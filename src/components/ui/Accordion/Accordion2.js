import { useState, useRef, useEffect } from "react";

// ── Animated Panel ─────────────────────────────────────────────────────────
function AccordionPanel({ isOpen, children }) {
    const ref = useRef(null);
    const [height, setHeight] = useState(isOpen ? "auto" : "0px");
    const [overflow, setOverflow] = useState(isOpen ? "visible" : "hidden");

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (isOpen) {
            const scrollH = el.scrollHeight;
            setHeight(`${scrollH}px`);
            setOverflow("hidden");
            const t = setTimeout(() => { setHeight("auto"); setOverflow("visible"); }, 250);
            return () => clearTimeout(t);
        } else {
            setHeight(`${el.scrollHeight}px`);
            setOverflow("hidden");
            requestAnimationFrame(() => requestAnimationFrame(() => setHeight("0px")));
        }
    }, [isOpen]);

    return (
        <div ref={ref} style={{ height, overflow }} className="transition-[height] duration-250 ease-in-out">
            {children}
        </div>
    );
}

// ── Accordion (reusable) ───────────────────────────────────────────────────
export function Accordion({ items = [], multi = false, bordered = true, flush = false, iconPosition = "right", renderIcon, onChange, className = "" }) {
    const [openIds, setOpenIds] = useState(() => items.filter((i) => i.defaultOpen).map((i) => i.id));

    function toggle(id) {
        setOpenIds((prev) => {
            const next = multi
                ? prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]
                : prev.includes(id) ? [] : [id];
            onChange?.(next);
            return next;
        });
    }

    const defaultIcon = (open) => (
        <svg className={`w-3.5 h-3.5 text-gray-500 transition-transform duration-250 ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
    );

    return (
        <div className={`${bordered && !flush ? "border border-gray-200 rounded-lg overflow-hidden" : ""} ${flush ? "divide-y divide-gray-200" : ""} ${className}`}>
            {items.map((item, i) => {
                const isOpen = openIds.includes(item.id);
                const icon = renderIcon ? renderIcon(isOpen) : defaultIcon(isOpen);
                const isLast = i === items.length - 1;
                return (
                    <div key={item.id} className={bordered && !flush && !isLast ? "border-b border-gray-200" : ""}>
                        <button
                            type="button"
                            disabled={item.disabled}
                            onClick={() => !item.disabled && toggle(item.id)}
                            aria-expanded={isOpen}
                            className={`w-full flex items-center gap-3 px-0 py-3 text-left transition-colors focus:outline-none ${item.disabled ? "cursor-not-allowed opacity-50" : "hover:opacity-70 cursor-pointer"} ${iconPosition === "left" ? "flex-row-reverse justify-end" : ""}`}
                        >
                            <span className="flex-1 text-sm font-medium text-gray-800">{item.title}</span>
                            <span className="shrink-0">{icon}</span>
                        </button>
                        <AccordionPanel isOpen={isOpen}>
                            <div className="pb-2">{item.content}</div>
                        </AccordionPanel>
                    </div>
                );
            })}
        </div>
    );
}