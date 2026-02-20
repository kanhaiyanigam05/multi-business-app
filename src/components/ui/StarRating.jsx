import { Star } from "lucide-react";

const StarRating = ({ rating }) => {
    return (
        <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => {
                const starValue = i + 1;

                if (rating >= starValue) {
                    return (
                        <Star
                            key={i}
                            className="w-4 h-4 fill-yellow-500 text-yellow-500"
                        />
                    );
                }

                if (rating >= starValue - 0.5) {
                    return (
                        <div key={i} className="relative w-4 h-4">
                            <Star className="absolute w-4 h-4 text-gray-300" />
                            <div className="absolute overflow-hidden w-1/2">
                                <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                            </div>
                        </div>
                    );
                }

                return (
                    <Star
                        key={i}
                        className="w-4 h-4 text-gray-300"
                    />
                );
            })}
        </div>
    );
};
export default StarRating;