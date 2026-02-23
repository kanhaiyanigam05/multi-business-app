import { useState, useRef, useEffect } from "react";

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
            const t = setTimeout(() => {
                setHeight("auto");
                setOverflow("visible");
            }, 250);
            return () => clearTimeout(t);
        } else {
            // Snap from auto → px so transition fires
            setHeight(`${el.scrollHeight}px`);
            setOverflow("hidden");
            requestAnimationFrame(() => {
                requestAnimationFrame(() => setHeight("0px"));
            });
        }
    }, [isOpen]);

    return (
        <div
            ref={ref}
            style={{ height, overflow }}
            className="transition-[height] duration-250 ease-in-out"
        >
            {children}
        </div>
    );
}

// ── Single item ───────────────────────────────────────────────────────────────
const AccordionItem = ({item, isOpen, onToggle, bordered, flush, iconPosition, renderIcon, isLast}) => {
    const disabled = item.disabled;

    const defaultIcon = (open) => (
        <svg
            className={`w-4 h-4 text-gray-500 transition-transform duration-250 ${open ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
        >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
    );

    const icon = renderIcon ? renderIcon(isOpen) : defaultIcon(isOpen);

    return (
        <div
            className={`
        ${bordered && !flush ? (isLast ? "" : "border-b border-gray-200") : ""}
        ${disabled ? "opacity-50" : ""}
      `}
        >
            {/* Header */}
            <button
                type="button"
                disabled={disabled}
                onClick={onToggle}
                aria-expanded={isOpen}
                className={`
          w-full flex items-center gap-3 px-4 py-3.5 text-left
          transition-colors focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-400
          ${disabled ? "cursor-not-allowed" : "hover:bg-gray-50 cursor-pointer"}
          ${iconPosition === "left" ? "flex-row-reverse justify-end" : ""}
        `}
            >
        <span className="flex-1 text-sm font-medium text-gray-800">
          {item.title}
        </span>
                <span className="shrink-0">{icon}</span>
            </button>

            {/* Animated body */}
            <AccordionPanel isOpen={isOpen}>
                <div className="px-4 pb-4 text-sm text-gray-600 leading-relaxed">
                    {item.content}
                </div>
            </AccordionPanel>
        </div>
    );
}

// ── Accordion root ────────────────────────────────────────────────────────────
const Accordion = ({
                                      items = [],
                                      multi = false,
                                      bordered = true,
                                      flush = false,
                                      iconPosition = "right",
                                      renderIcon,
                                      onChange,
                                      className = "",
                                  }) => {
    const [openIds, setOpenIds] = useState(() =>
        items.filter((i) => i.defaultOpen).map((i) => i.id)
    );

    function toggle(id) {
        setOpenIds((prev) => {
            let next;
            if (multi) {
                next = prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id];
            } else {
                next = prev.includes(id) ? [] : [id];
            }
            onChange?.(next);
            return next;
        });
    }

    return (
        <div
            className={`
        ${bordered && !flush ? "border border-gray-200 rounded-lg overflow-hidden" : ""}
        ${flush ? "divide-y divide-gray-200" : ""}
        ${className}
      `}
        >
            {items.map((item, i) => (
                <AccordionItem
                    key={item.id}
                    item={item}
                    isOpen={openIds.includes(item.id)}
                    onToggle={() => !item.disabled && toggle(item.id)}
                    bordered={bordered}
                    flush={flush}
                    iconPosition={iconPosition}
                    renderIcon={renderIcon}
                    isLast={i === items.length - 1}
                />
            ))}
        </div>
    );
}
export default Accordion;
