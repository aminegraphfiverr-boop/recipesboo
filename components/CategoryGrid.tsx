import React, { useState } from 'react';
import { Category } from '../types';
import useSound from '../hooks/useSound';
import { CLICK_SOUND_URL } from '../assets/clickSound';

interface CategoryGridProps {
    categories: Category[];
    onSelectCategory: (category: Category) => void;
}

const CategoryGrid: React.FC<CategoryGridProps> = ({ categories, onSelectCategory }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const playClickSound = useSound(CLICK_SOUND_URL);

    const filteredCategories = categories.filter(category =>
        category.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div>
            <div className="my-6 text-center text-white bg-primary dark:bg-primary-dark p-4 rounded-lg shadow-lg">
                <h2 className="text-3xl font-bold uppercase">
                    <i className="fas fa-list-alt mr-3"></i>
                    Categories
                </h2>
            </div>

            <div className="relative mb-6 max-w-lg mx-auto">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                    <i className="fas fa-search text-gray-400"></i>
                </span>
                <input
                    type="text"
                    placeholder="Search Categories..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border rounded-full bg-white dark:bg-gray-800 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary-dark"
                />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
                {filteredCategories.map((category, index) => (
                    <div
                        key={index}
                        className="group relative rounded-lg overflow-hidden cursor-pointer shadow-lg transform transition-transform duration-300 hover:scale-105"
                        onClick={() => {
                            playClickSound();
                            onSelectCategory(category);
                        }}
                    >
                        <img
                            src={category.imageUrl}
                            alt={category.name}
                            className="w-full h-32 object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center p-2 transition-opacity duration-300 group-hover:bg-opacity-60">
                            <h3 className="text-white text-lg font-bold text-center text-shadow">{category.name}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CategoryGrid;
