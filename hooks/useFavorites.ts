
import React, { createContext, useState, useEffect, useCallback, useContext, ReactNode } from 'react';
import { Recipe } from '../types';

const FAVORITES_KEY = 'recipe_favorites';

// 1. Define the context shape
interface FavoritesContextType {
    favorites: Recipe[];
    addFavorite: (recipe: Recipe) => void;
    removeFavorite: (recipeTitle: string) => void;
    isFavorite: (recipeTitle: string) => boolean;
}

// 2. Create the context with a default undefined value
const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

// 3. Create the Provider component that will hold the state
export const FavoritesProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [favorites, setFavorites] = useState<Recipe[]>([]);

    useEffect(() => {
        try {
            const storedFavorites = window.localStorage.getItem(FAVORITES_KEY);
            if (storedFavorites) {
                setFavorites(JSON.parse(storedFavorites));
            }
        } catch (error) {
            console.error('Could not load favorites from localStorage', error);
        }
    }, []);

    const saveFavorites = (newFavorites: Recipe[]) => {
        try {
            setFavorites(newFavorites);
            window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
        } catch (error) {
            console.error('Could not save favorites to localStorage', error);
        }
    };

    const addFavorite = useCallback((recipe: Recipe) => {
        // Prevent adding duplicates
        if (!favorites.some(fav => fav.title === recipe.title)) {
            saveFavorites([...favorites, recipe]);
        }
    }, [favorites]);

    const removeFavorite = useCallback((recipeTitle: string) => {
        const newFavorites = favorites.filter(fav => fav.title !== recipeTitle);
        saveFavorites(newFavorites);
    }, [favorites]);

    const isFavorite = useCallback((recipeTitle: string): boolean => {
        return favorites.some(fav => fav.title === recipeTitle);
    }, [favorites]);

    const value = { favorites, addFavorite, removeFavorite, isFavorite };

    // Fix: Replaced JSX with React.createElement to be valid in a .ts file.
    // The errors indicate that JSX syntax is not being processed correctly,
    // likely because the file has a .ts extension instead of .tsx.
    return React.createElement(FavoritesContext.Provider, { value }, children);
};

// 4. Create the custom hook that components will use to access the context
const useFavorites = () => {
    const context = useContext(FavoritesContext);
    if (context === undefined) {
        throw new Error('useFavorites must be used within a FavoritesProvider');
    }
    return context;
};

export default useFavorites;