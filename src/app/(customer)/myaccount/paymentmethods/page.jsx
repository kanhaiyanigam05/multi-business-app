"use client";
import { useState } from "react";
const PaymentMethodsPage = () => {
    const cards = [];
    const onAddPayment = () => {};
    const onDeleteCard = () => {};
    const onSetDefaultCard = () => {};
    return (
        <div className="max-w-4xl px-10 py-8 space-y-6">
            <h1 className="text-xl font-bold text-gray-900">Payment Methods</h1>

            {/* Add Payment section */}
            <div>
                <h2 className="text-base font-semibold text-gray-900">Add Payment</h2>
                <p className="text-sm text-gray-500 mt-0.5">Add and manage your payment cards.</p>
            </div>

            {/* Payment Cards */}
            <div>
                <h2 className="text-base font-semibold text-gray-900 mb-2">Payment Cards</h2>

                {cards.length > 0 && (
                    <div className="mb-2">
                        {cards.map((card) => (
                            <PaymentCardRow
                                key={card.id}
                                card={card}
                                onDelete={onDeleteCard}
                                onSetDefault={onSetDefaultCard}
                            />
                        ))}
                    </div>
                )}

                <button
                    type="button"
                    onClick={onAddPayment}
                    className="text-sm text-blue-600 hover:text-blue-700 hover:underline transition-colors focus:outline-none"
                >
                    Add New Payment
                </button>
            </div>
        </div>
    );
}
export default PaymentMethodsPage;


// ── Card Brand Icon ───────────────────────────────────────────────────────
function CardBrandIcon({ brand }) {
    const brands = {
        visa: (
            <svg viewBox="0 0 38 24" className="w-10 h-6">
                <rect width="38" height="24" rx="4" fill="#1A1F71" />
                <text x="6" y="17" fill="white" fontSize="11" fontWeight="bold" fontFamily="Arial">VISA</text>
            </svg>
        ),
        mastercard: (
            <svg viewBox="0 0 38 24" className="w-10 h-6">
                <rect width="38" height="24" rx="4" fill="#252525" />
                <circle cx="15" cy="12" r="7" fill="#EB001B" />
                <circle cx="23" cy="12" r="7" fill="#F79E1B" fillOpacity="0.9" />
            </svg>
        ),
        amex: (
            <svg viewBox="0 0 38 24" className="w-10 h-6">
                <rect width="38" height="24" rx="4" fill="#2557D6" />
                <text x="4" y="17" fill="white" fontSize="9" fontWeight="bold" fontFamily="Arial">AMEX</text>
            </svg>
        ),
        default: (
            <svg viewBox="0 0 38 24" className="w-10 h-6">
                <rect width="38" height="24" rx="4" fill="#6B7280" />
                <rect x="4" y="8" width="30" height="3" rx="1" fill="white" fillOpacity="0.5" />
                <rect x="4" y="14" width="12" height="2" rx="1" fill="white" fillOpacity="0.5" />
            </svg>
        ),
    };
    return brands[brand] || brands.default;
}

// ── Payment Card Row ──────────────────────────────────────────────────────
function PaymentCardRow({ card, onDelete, onSetDefault }) {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div className="flex items-center gap-4 py-3 border-b border-gray-100 last:border-0">
            <CardBrandIcon brand={card.brand} />
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-800">
            •••• •••• •••• {card.last4}
          </span>
                    {card.isDefault && (
                        <span className="text-xs bg-green-100 text-green-700 font-medium px-2 py-0.5 rounded-full">
              Default
            </span>
                    )}
                </div>
                <p className="text-xs text-gray-400">Expires {card.expiry}</p>
            </div>

            {/* Three-dot menu */}
            <div className="relative">
                <button
                    onClick={() => setMenuOpen((v) => !v)}
                    className="p-1.5 rounded hover:bg-gray-100 transition-colors focus:outline-none"
                >
                    <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                        <circle cx="12" cy="5" r="1.5" />
                        <circle cx="12" cy="12" r="1.5" />
                        <circle cx="12" cy="19" r="1.5" />
                    </svg>
                </button>
                {menuOpen && (
                    <div className="absolute right-0 top-8 z-20 bg-white border border-gray-200 rounded-lg shadow-lg py-1 w-40">
                        {!card.isDefault && (
                            <button
                                onClick={() => { onSetDefault?.(card); setMenuOpen(false); }}
                                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                            >
                                Set as Default
                            </button>
                        )}
                        <button
                            onClick={() => { onDelete?.(card); setMenuOpen(false); }}
                            className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50"
                        >
                            Remove
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
