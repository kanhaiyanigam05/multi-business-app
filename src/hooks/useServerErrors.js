import { useCallback } from 'react'

/**
 * Maps Laravel 422 validation errors onto react-hook-form fields.
 * Usage: const { applyServerErrors } = useServerErrors(setError)
 */
export const useServerErrors = (setError) => {
    const applyServerErrors = useCallback(
        ({ message, validationErrors }) => {
            if (validationErrors) {
                Object.entries(validationErrors).forEach(([field, msg]) => {
                    setError(field, { type: 'server', message: msg })
                })
            } else {
                setError('root', { type: 'server', message })
            }
        },
        [setError]
    )

    return { applyServerErrors }
}