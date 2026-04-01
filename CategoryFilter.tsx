
import React from 'react';

interface CategoryFilterProps {
    categories: string[];
    selectedCategory: string;
    onSelectCategory: (category: string) => void;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({ categories, selectedCategory, onSelectCategory }) => {
    return (
        <div className="flex flex-wrap justify-center gap-3 mb-8">
            {categories.map((category) => (
                <button
                    key={category}
                    onClick={() => onSelectCategory(category)}
                    className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ease-out border shadow-sm
                        ${selectedCategory === category
                            ? 'bg-green-600 text-white border-green-600 shadow-green-200 transform scale-105'
                            : 'bg-white text-gray-600 border-gray-100 hover:border-green-200 hover:bg-green-50 hover:text-green-700 hover:shadow-md hover:-translate-y-0.5 active:scale-95'
                        }`}
                >
                    {category}
                </button>
            ))}
        </div>
    );
};
