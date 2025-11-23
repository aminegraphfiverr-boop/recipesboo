import React from 'react';
import { Recipe } from '../types';
import useSound from '../hooks/useSound';
import { CLICK_SOUND_URL } from '../assets/clickSound';

interface FavoritesPageProps {
    favoriteRecipes: Recipe[];
    onSelectRecipe: (recipe: Recipe) => void;
}

const FavoritesPage: React.FC<FavoritesPageProps> = ({ favoriteRecipes, onSelectRecipe }) => {
    const playClickSound = useSound(CLICK_SOUND_URL);

    return (
        <div>
            <div className="my-6 text-center text-white bg-primary dark:bg-primary-dark p-4 rounded-lg shadow-lg">
                <h2 className="text-3xl font-bold uppercase">
                    <i className="fas fa-heart mr-3"></i>
                    Favorite Recipes
                </h2>
            </div>

            {favoriteRecipes.length === 0 ? (
                <div className="text-center p-8 text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-800 rounded-lg shadow-md">
                    <p className="text-xl">You haven't saved any favorite recipes yet.</p>
                    <p>Click the heart icon on a recipe to add it here!</p>
                </div>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
                    {favoriteRecipes.map((recipe, index) => (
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
            )}
        </div>
    );
};

export default FavoritesPage;
