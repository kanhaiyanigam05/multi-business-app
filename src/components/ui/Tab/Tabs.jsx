"use client";
import {useEffect, useRef, useState} from "react";

const Tabs = ({ tabs, activeTab, onChange, className = "" }) => {
    return (
        <div className={`relative flex border-b border-gray-200 ${className}`}>
            {tabs.map((tab) => {
                const isActive = tab.id === activeTab;
                return (
                    <button
                        key={tab.id}
                        type="button"
                        onClick={() => onChange(tab.id)}
                        className={`flex-1 py-3 text-sm font-medium transition-colors focus:outline-none cursor-pointer
              ${isActive ? "text-gray-900" : "text-gray-500 hover:text-gray-700"}
            `}
                    >
                        {tab.label}
                    </button>
                );
            })}

            {/* Animated underline indicator */}
            <ActiveIndicator tabs={tabs} activeTab={activeTab} />
        </div>
    );
}

export const ActiveIndicator = ({ tabs, activeTab }) => {
    const containerRef = useRef(null);
    const [style, setStyle] = useState({ left: 0, width: 0 });

    useEffect(() => {
        const container = containerRef.current?.parentElement;
        if (!container) return;
        const idx = tabs.findIndex((t) => t.id === activeTab);
        const buttons = container.querySelectorAll("button");
        const btn = buttons[idx];
        if (!btn) return;
        setStyle({ left: btn.offsetLeft, width: btn.offsetWidth });
    }, [activeTab, tabs]);

    return (
        <span
            ref={containerRef}
            className="absolute bottom-0 h-0.5 bg-gray-900 transition-all duration-200"
            style={style}
        />
    );
}
export default Tabs;