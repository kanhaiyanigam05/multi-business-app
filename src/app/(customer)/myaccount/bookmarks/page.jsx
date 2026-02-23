
const BookmarksPage = () => {
    const bookmarks = [];
    return (
        <div className="px-10 py-8 min-h-[60vh] flex flex-col">
            <h1 className="text-xl font-bold text-gray-900 mb-0">Bookmarks</h1>

            {bookmarks.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center gap-3">
                    {/* Bookmark icon */}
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
                            d="M5 3h14a1 1 0 011 1v17l-7-4-7 4V4a1 1 0 011-1z"
                        />
                    </svg>

                    <p className="text-base font-semibold text-gray-700">No Bookmarks</p>
                    <p className="text-sm text-gray-500 leading-relaxed">
                        You haven&#39;t bookmarked your favorite businesses yet?
                        <br />
                        Get to it!
                    </p>
                </div>
            ) : (
                <div className="mt-4 divide-y divide-gray-100">
                    {bookmarks.map((b) => (
                        <div key={b.id} className="py-3 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center shrink-0">
                                {b.logo ? (
                                    <img src={b.logo} alt={b.name} className="w-full h-full object-cover rounded-full" />
                                ) : (
                                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5A2.25 2.25 0 0011.25 11.25H8.25A2.25 2.25 0 006 13.5V21m0 0H3.75A2.25 2.25 0 011.5 18.75V7.5A2.25 2.25 0 013.75 5.25h16.5A2.25 2.25 0 0122.5 7.5v11.25A2.25 2.25 0 0120.25 21H18m-4.5 0V13.5A2.25 2.25 0 0011.25 11.25H8.25" />
                                    </svg>
                                )}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-gray-900 truncate">{b.name}</p>
                                {b.category && <p className="text-xs text-gray-500">{b.category}</p>}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
export default BookmarksPage;