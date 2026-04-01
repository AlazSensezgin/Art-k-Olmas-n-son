
import React, { useState } from 'react';

interface RatingProps {
    currentRating: number;
    onRate: (rating: number) => void;
}

export const Rating: React.FC<RatingProps> = ({ currentRating, onRate }) => {
    const [hoverRating, setHoverRating] = useState<number>(0);
    const [hasRated, setHasRated] = useState<boolean>(false);

    const handleRate = (rating: number) => {
        onRate(rating);
        setHasRated(true);
        // 2 saniye sonra "Teşekkürler" mesajını kaldır
        setTimeout(() => setHasRated(false), 2000);
    };

    return (
        <div className="mt-4 pt-3 border-t border-gray-100">
            <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Fikri Puanla:
                </span>
                {hasRated ? (
                    <span className="text-sm font-medium text-green-600 animate-fadeIn">
                        Teşekkürler!
                    </span>
                ) : (
                    <div className="flex space-x-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                key={star}
                                type="button"
                                onClick={() => handleRate(star)}
                                onMouseEnter={() => setHoverRating(star)}
                                onMouseLeave={() => setHoverRating(0)}
                                className="focus:outline-none transition-transform hover:scale-110"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill={star <= (hoverRating || currentRating) ? "currentColor" : "none"}
                                    stroke="currentColor"
                                    strokeWidth={2}
                                    className={`w-6 h-6 ${
                                        star <= (hoverRating || currentRating)
                                            ? "text-yellow-400"
                                            : "text-gray-300"
                                    }`}
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.545.044.757.774.38 1.166l-4.257 3.985a.562.562 0 00-.165.55l1.293 5.82c.14.575-.456.993-.945.735l-4.974-2.675a.562.562 0 00-.554 0l-4.974 2.675c-.489.258-1.084-.16-.945-.735l1.293-5.82a.562.562 0 00-.165-.55l-4.257-3.985c-.378-.392-.166-1.122.38-1.166l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
                                    />
                                </svg>
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
