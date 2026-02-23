import { useState, useEffect, useCallback, useRef } from 'react';
import axios from 'axios';
import apiClient from "@/lib/api-client";

// ─── Helper: flatten Laravel 422 validation errors ───────────────────────────
const flattenLaravelErrors = (errors) => {
    return Object.fromEntries(
        Object.entries(errors).map(([key, val]) => [key, Array.isArray(val) ? val[0] : val])
    )
}

// ─── useFetch Hook ────────────────────────────────────────────────────────────
/**
 * A fully-featured fetch hook for Laravel REST APIs.
 *
 * @param {string|null} url          - Endpoint to auto-fetch on mount (null = manual only)
 * @param {object}      options
 * @param {'GET'|'POST'|'PUT'|'PATCH'|'DELETE'} options.method   - HTTP method (default: 'GET')
 * @param {object}      options.params       - Query params (GET)
 * @param {object}      options.body         - Request body (POST/PUT/PATCH)
 * @param {boolean}     options.immediate    - Auto-fetch on mount (default: true for GET)
 * @param {number}      options.skeletonDelay - Min ms to show skeleton (default: 300)
 * @param {number}      options.debounce     - Debounce ms before firing (default: 0)
 * @param {function}    options.transform    - Transform response data before storing
 * @param {function}    options.onSuccess    - Callback on success(data)
 * @param {function}    options.onError      - Callback on error(error)
 * @param {any}         options.initialData  - Initial value for `data`
 * @param {boolean}     options.paginated    - Enable Laravel pagination support
 */
const useFetch = (url = null, options = {}) => {
    const {
        method = 'GET',
        params = null,
        body = null,
        immediate = method === 'GET',
        skeletonDelay = 300,
        debounce = 0,
        transform = null,
        onSuccess = null,
        onError = null,
        initialData = null,
        paginated = false,
    } = options

    // ── State ──────────────────────────────────────────────────────────────────
    const [data, setData]                         = useState(initialData)
    const [error, setError]                       = useState(null)
    const [validationErrors, setValidationErrors] = useState(null)
    const [loading, setLoading]                   = useState(false)
    const [showSkeleton, setShowSkeleton]         = useState(false)
    const [status, setStatus]                     = useState(null)
    const [meta, setMeta]                         = useState(null)
    const [links, setLinks]                       = useState(null)
    const [fetchCount, setFetchCount]             = useState(0)

    // ── Refs ───────────────────────────────────────────────────────────────────
    const abortControllerRef = useRef(null)
    const skeletonTimerRef   = useRef(null)
    const debounceTimerRef   = useRef(null)
    const isMountedRef       = useRef(true)

    useEffect(() => {
        isMountedRef.current = true
        return () => {
            isMountedRef.current = false
            clearTimeout(skeletonTimerRef.current)
            clearTimeout(debounceTimerRef.current)
            abortControllerRef.current?.abort()
        }
    }, [])

    // ── Core execute function ──────────────────────────────────────────────────
    const execute = useCallback(
        async (overrides = {}) => {
            const finalUrl    = overrides.url    ?? url
            const finalMethod = (overrides.method ?? method).toUpperCase()
            const finalParams = overrides.params ?? params
            const finalBody   = overrides.body   ?? body

            if (!finalUrl) {
                console.warn('[useFetch] No URL provided.')
                return
            }

            // Cancel any in-flight request
            abortControllerRef.current?.abort()
            abortControllerRef.current = new AbortController()

            if (isMountedRef.current) {
                setError(null)
                setValidationErrors(null)
                setStatus(null)
                setLoading(true)
            }

            // Show skeleton only after skeletonDelay ms to avoid flash on fast responses
            skeletonTimerRef.current = setTimeout(() => {
                if (isMountedRef.current) setShowSkeleton(true)
            }, skeletonDelay)

            const startTime = Date.now()

            try {
                const response = await apiClient.request({
                    url: finalUrl,
                    method: finalMethod,
                    params: finalMethod === 'GET' ? finalParams : undefined,
                    data:
                        finalMethod !== 'GET'
                            ? finalBody instanceof FormData
                                ? finalBody
                                : { ...finalBody }
                            : undefined,
                    signal: abortControllerRef.current.signal,
                })

                if (!isMountedRef.current) return

                const raw = response.data

                // ── Unpack Laravel response shapes ──
                // Shape 1: { data: [...], meta: {...}, links: {...} }  → paginated collection
                // Shape 2: { data: {...} }                             → single resource
                // Shape 3: raw array / object                         → plain response
                let extracted = raw

                if (paginated && raw?.meta) {
                    setMeta(raw.meta)
                    setLinks(raw.links ?? null)
                    extracted = raw.data
                } else if (raw?.data !== undefined && !Array.isArray(raw)) {
                    extracted = raw.data
                }

                const final = transform ? transform(extracted) : extracted

                setData(final)
                setStatus(response.status)
                setFetchCount((c) => c + 1)

                if (onSuccess) onSuccess(final, response)

                return { data: final, status: response.status, response }

            } catch (err) {
                if (!isMountedRef.current) return
                if (axios.isCancel(err)) return // aborted — ignore silently

                const httpStatus = err.response?.status ?? null
                setStatus(httpStatus)

                if (httpStatus === 422 && err.response?.data?.errors) {
                    const flat = flattenLaravelErrors(err.response.data.errors)
                    setValidationErrors(flat)
                    setError({ message: 'Validation failed', status: 422, errors: flat })
                } else {
                    const message =
                        err.response?.data?.message ?? err.message ?? 'Something went wrong'
                    setError({ message, status: httpStatus, raw: err })
                }

                if (onError) onError(err)

                return { error: err, status: httpStatus }

            } finally {
                if (isMountedRef.current) {
                    const elapsed   = Date.now() - startTime
                    const remaining = Math.max(0, skeletonDelay - elapsed)
                    setTimeout(() => {
                        if (isMountedRef.current) {
                            clearTimeout(skeletonTimerRef.current)
                            setShowSkeleton(false)
                            setLoading(false)
                        }
                    }, remaining)
                }
            }
        },
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [url, method, JSON.stringify(params), JSON.stringify(body)]
    )

    // ── Debounced execute ──────────────────────────────────────────────────────
    const debouncedExecute = useCallback(
        (overrides = {}) => {
            clearTimeout(debounceTimerRef.current)
            debounceTimerRef.current = setTimeout(() => execute(overrides), debounce)
        },
        [execute, debounce]
    )

    const trigger = debounce > 0 ? debouncedExecute : execute

    // ── Auto-fetch on mount / when url or params change ────────────────────────
    useEffect(() => {
        if (immediate && url) execute()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [url, JSON.stringify(params), immediate])

    // ── Pagination helpers ─────────────────────────────────────────────────────
    const goToPage = useCallback(
        (page) => execute({ params: { ...params, page } }),
        [execute, params]
    )

    const nextPage = useCallback(() => {
        if (meta?.current_page < meta?.last_page) goToPage(meta.current_page + 1)
    }, [meta, goToPage])

    const prevPage = useCallback(() => {
        if (meta?.current_page > 1) goToPage(meta.current_page - 1)
    }, [meta, goToPage])

    // ── Reset ──────────────────────────────────────────────────────────────────
    const reset = useCallback(() => {
        abortControllerRef.current?.abort()
        setData(initialData)
        setError(null)
        setValidationErrors(null)
        setLoading(false)
        setShowSkeleton(false)
        setStatus(null)
        setMeta(null)
        setLinks(null)
    }, [initialData])

    return {
        // Core state
        data,
        error,
        validationErrors,
        loading,
        showSkeleton,
        status,
        fetchCount,

        // Pagination
        meta,
        links,
        goToPage,
        nextPage,
        prevPage,
        hasNextPage: meta ? meta.current_page < meta.last_page : false,
        hasPrevPage: meta ? meta.current_page > 1 : false,

        // Actions
        execute: trigger,
        refetch: () => execute(),
        reset,

        // Convenience booleans
        isIdle:    !loading && fetchCount === 0,
        isSuccess: !loading && !error && fetchCount > 0,
        isError:   !loading && !!error,
        isEmpty:   !loading && !error && (Array.isArray(data) ? data.length === 0 : !data),
    }
}

export default useFetch