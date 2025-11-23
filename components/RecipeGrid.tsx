import React, { useState } from 'react';
import { Recipe } from '../types';
import useSound from '../hooks/useSound';
import { CLICK_SOUND_URL } from '../assets/clickSound';

interface RecipeGridProps {
    recipes: Recipe[];
    categoryName: string;
    onSelectRecipe: (recipe: Recipe) => void;
}

const RecipeGrid: React.FC<RecipeGridProps> = ({ recipes, categoryName, onSelectRecipe }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const playClickSound = useSound(CLICK_SOUND_URL);

    const filteredRecipes = recipes.filter(recipe =>
        recipe.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div>
            <div className="my-6 text-center text-white bg-primary dark:bg-primary-dark p-4 rounded-lg shadow-lg">
                <h2 className="text-3xl font-bold uppercase">
                    <i className="fas fa-utensils mr-3"></i>
                    {categoryName} Recipes
                </h2>
            </div>
            
            <div className="relative mb-6 max-w-lg mx-auto">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                    <i className="fas fa-search text-gray-400"></i>
                </span>
                <input
                    type="text"
                    placeholder="Search Recipes..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border rounded-full bg-white dark:bg-gray-800 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary-dark"
                />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
                {filteredRecipes.map((recipe, index) => (
                    <div
                        key={index}
                        className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden cursor-pointer shadow-lg transform transition-transform duration-300 hover:scale-105 flex flex-col"
                        onClick={() => {
                            playClickSound();
                            onSelectRecipe(recipe);
                        }}
                    >
                        <img
                            src={recipe.imageUrl}
                            alt={recipe.title}
                            className="w-full h-32 object-cover"
                        />
                        <div className="p-3 text-center flex-grow flex items-center justify-center">
                            <h3 className="font-semibold">{recipe.title}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RecipeGrid;
