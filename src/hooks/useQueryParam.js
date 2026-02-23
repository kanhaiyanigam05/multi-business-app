"use client";
import {useState} from "react";

const useQueryParam = (key, defaultValue) => {
    function read() {
        try {
            const params = new URLSearchParams(window.location.search);
            return params.get(key) || defaultValue;
        } catch {
            return defaultValue;
        }
    }

    const [value, setValueState] = useState(read);

    function setValue(next) {
        setValueState(next);
        try {
            const params = new URLSearchParams(window.location.search);
            params.set(key, next);
            window.history.replaceState(null, "", `${window.location.pathname}?${params.toString()}`);
        } catch {
            // silently ignore in restricted environments
        }
    }

    return [value, setValue];
}

export default useQueryParam;