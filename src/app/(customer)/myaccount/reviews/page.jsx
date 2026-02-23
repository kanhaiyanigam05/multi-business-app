
const ReviewsPage = () => {
    const reviews = [];
    return (
        <div className="px-10 py-8 min-h-[60vh] flex flex-col">
            <h1 className="text-xl font-bold text-gray-900">Reviews</h1>

            {reviews.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center gap-3">
                    {/* Write/edit icon */}
                    <svg
                        className="w-16 h-16 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.25}
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M16.862 3.487a2.25 2.25 0 013.182 3.182L8.5 18.212l-4.5 1 1-4.5L16.862 3.487z"
                        />
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M3 21h18"
                        />
                    </svg>

                    <p className="text-base font-semibold text-gray-700">No Reviews</p>
                    <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
                        You haven&#39;t posted any reviews yet. You can add them
                        <br />
                        by writing a review for business.
                    </p>
                </div>
            ) : (
                <div className="mt-4 divide-y divide-gray-100">
                    {reviews.map((r) => (
                        <div key={r.id} className="py-4">
                            <div className="flex items-start justify-between gap-3 mb-1">
                                <div>
                                    <p className="text-sm font-semibold text-gray-900">{r.businessName}</p>
                                    {r.category && (
                                        <p className="text-xs text-gray-500">{r.category}</p>
                                    )}
                                </div>
                                <p className="text-xs text-gray-400 shrink-0">{r.date}</p>
                            </div>
                            <StarRating rating={r.rating} />
                            {r.comment && (
                                <p className="text-sm text-gray-600 mt-1.5">{r.comment}</p>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

const StarRating = ({ rating = 0, max = 5 }) => {
    return (
        <div className="flex items-center gap-0.5">
            {Array.from({ length: max }).map((_, i) => (
                <svg
                    key={i}
                    className={`w-4 h-4 ${i < rating ? "text-yellow-400" : "text-gray-300"}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
            ))}
        </div>
    );
}

export default ReviewsPage;