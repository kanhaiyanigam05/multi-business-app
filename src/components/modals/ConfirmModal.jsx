import ModalWrapper from "@/components/modals/ModalWrapper";

const ConfirmModal = ({isOpen = false, title = "Are you sure?", description = "", cancelText = "Cancel", confirmText = "Confirm", confirmVariant = "green", onCancel = () => {}, onConfirm = () => {}, loading = false}) => {
    if (!isOpen) return null;

    const variantClasses = {
        green: "bg-green-700 hover:bg-green-800 focus:ring-green-500",
        red: "bg-red-600 hover:bg-red-700 focus:ring-red-400",
        blue: "bg-blue-600 hover:bg-blue-700 focus:ring-blue-400",
    };

    const confirmClass = variantClasses[confirmVariant] ?? variantClasses.green;

    return (
        <ModalWrapper
            onClick={(e) => {
                if (e.target === e.currentTarget) onCancel();
            }}
        >
            <div className="bg-white rounded-lg shadow-2xl w-full max-w-md mx-4">
                {/* Header */}
                <div className="flex items-center justify-between px-6 pt-5 pb-4">
                    <h2 className="text-base font-semibold text-gray-800">{title}</h2>
                    <button
                        onClick={onCancel}
                        className="text-gray-400 hover:text-gray-600 w-7 h-7 flex items-center justify-center rounded hover:bg-gray-100 transition-colors text-xl leading-none"
                        aria-label="Close"
                    >
                        ×
                    </button>
                </div>

                {/* Body */}
                {description && (
                    <div className="px-6 pb-5">
                        <p className="text-sm text-gray-700">{description}</p>
                    </div>
                )}

                {/* Footer */}
                <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-200">
                    <button
                        type="button"
                        onClick={onCancel}
                        disabled={loading}
                        className="px-5 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-400 disabled:opacity-50"
                    >
                        {cancelText}
                    </button>
                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={loading}
                        className={`px-5 py-2 text-sm font-medium text-white rounded transition-colors focus:outline-none focus:ring-2 disabled:opacity-60 flex items-center gap-2 ${confirmClass}`}
                    >
                        {loading && (
                            <svg
                                className="animate-spin h-4 w-4 text-white"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                            >
                                <circle
                                    className="opacity-25"
                                    cx="12"
                                    cy="12"
                                    r="10"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                />
                                <path
                                    className="opacity-75"
                                    fill="currentColor"
                                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                                />
                            </svg>
                        )}
                        {confirmText}
                    </button>
                </div>
            </div>
        </ModalWrapper>
    );
}
export default ConfirmModal;