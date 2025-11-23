import React, { useState, useEffect, useCallback } from 'react';
import { Category, Recipe, Page } from './types';
import { fetchCategories, fetchRecipes } from './services/googleSheetService';
import CategoryGrid from './components/CategoryGrid';
import RecipeGrid from './components/RecipeGrid';
import RecipeDetail from './components/RecipeDetail';
import Header from './components/Header';
import SideMenu from './components/SideMenu';
import PrivacyPolicy from './components/PrivacyPolicy';
import Contact from './components/Contact';
import ScrollToTopButton from './components/ScrollToTopButton';
import LoadingSpinner from './components/LoadingSpinner';
import SplashScreen from './components/SplashScreen';
import useSound from './hooks/useSound';
import { CLICK_SOUND_URL } from './assets/clickSound';
import useFavorites from './hooks/useFavorites';
import FavoritesPage from './components/FavoritesPage';
import BannerAd from './components/BannerAd';
import InterstitialAd from './components/InterstitialAd';


const App: React.FC = () => {
    const [isAppLoading, setIsAppLoading] = useState<boolean>(true);
    const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
    
    const [page, _setPage] = useState<Page>('categories');
    const [history, setHistory] = useState<Page[]>(['categories']);

    const [categories, setCategories] = useState<Category[]>([]);
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
    const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const [clickCount, setClickCount] = useState(0);
    const [showInterstitial, setShowInterstitial] = useState(false);
    
    const { favorites } = useFavorites();

    const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
        if (typeof window !== 'undefined') {
            return window.matchMedia('(prefers-color-scheme: dark)').matches;
        }
        return false;
    });

    const playClickSound = useSound(CLICK_SOUND_URL);

    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDarkMode]);

    const handleLoadingComplete = useCallback(() => {
        setIsAppLoading(false);
    }, []);

    const setPage = (newPage: Page) => {
        _setPage(newPage);
        setHistory(prevHistory => [...prevHistory, newPage]);
    };

    const handleUserInteraction = () => {
        const newCount = clickCount + 1;
        setClickCount(newCount);
        if (newCount > 0 && newCount % 4 === 0) {
            setShowInterstitial(true);
        }
    };

    const handleCloseInterstitial = () => {
        playClickSound();
        setShowInterstitial(false);
    };

    const loadCategories = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const fetchedCategories = await fetchCategories();
            setCategories(fetchedCategories);
        } catch (err) {
            setError('Failed to load recipe categories. Please check the Google Sheet link and format.');
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        loadCategories();
    }, [loadCategories]);

    const handleSelectCategory = async (category: Category) => {
        playClickSound();
        handleUserInteraction();
        setSelectedCategory(category);
        setIsLoading(true);
        setError(null);
        setPage('recipes');
        try {
            const fetchedRecipes = await fetchRecipes(category.sheetUrl);
            setRecipes(fetchedRecipes);
        } catch (err) {
            setError('Failed to load recipes for this category. Please check the corresponding sheet.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleSelectRecipe = (recipe: Recipe) => {
        playClickSound();
        handleUserInteraction();
        setSelectedRecipe(recipe);
        setPage('recipeDetail');
    };

    const handleGoBack = () => {
        playClickSound();
        handleUserInteraction();
        if (history.length > 1) {
            const newHistory = [...history];
            newHistory.pop();
            const previousPage = newHistory[newHistory.length - 1];
            
            // Clean up state based on where we are going
            if (previousPage === 'categories') {
                setSelectedCategory(null);
                setRecipes([]);
                setSelectedRecipe(null);
            } else if (previousPage === 'recipes' || previousPage === 'favorites') {
                 setSelectedRecipe(null);
            }

            _setPage(previousPage);
            setHistory(newHistory);
        }
    };
    
    const handleNavigation = (targetPage: 'categories' | 'privacy' | 'contact' | 'favorites') => {
        setPage(targetPage);
        setSelectedCategory(null);
        setSelectedRecipe(null);
        setRecipes([]);
    };

    const renderPage = () => {
        if (isLoading) {
            return <LoadingSpinner />;
        }
        if (error) {
            return <div className="text-center p-8 text-red-500 bg-red-100 dark:bg-red-900/50 rounded-lg m-4">{error}</div>;
        }

        switch (page) {
            case 'recipes':
                return selectedCategory && <RecipeGrid recipes={recipes} categoryName={selectedCategory.name} onSelectRecipe={handleSelectRecipe} />;
            case 'recipeDetail':
                return selectedRecipe && <RecipeDetail recipe={selectedRecipe} />;
            case 'privacy':
                return <PrivacyPolicy />;
            case 'contact':
                return <Contact />;
            case 'favorites':
                return <FavoritesPage favoriteRecipes={favorites} onSelectRecipe={handleSelectRecipe} />;
            case 'categories':
            default:
                return <CategoryGrid categories={categories} onSelectCategory={handleSelectCategory} />;
        }
    };
    
    if (isAppLoading) {
        return <SplashScreen onLoadingComplete={handleLoadingComplete} />;
    }

    return (
        <div className="bg-gray-100 dark:bg-gray-900 min-h-screen text-gray-800 dark:text-gray-200 font-sans transition-colors duration-300">
            <Header 
                page={page}
                onMenuOpen={() => { playClickSound(); setIsMenuOpen(true); }}
                onBack={handleGoBack}
                isDarkMode={isDarkMode}
                setIsDarkMode={(value) => { playClickSound(); setIsDarkMode(value); }}
             />
             <SideMenu 
                isOpen={isMenuOpen}
                onClose={() => setIsMenuOpen(false)}
                onNavigate={handleNavigation}
             />
            <div className="container mx-auto px-4 pb-28 pt-20"> {/* Increased pb for banner ad */}
                <main>{renderPage()}</main>
            </div>
            <ScrollToTopButton />
            <BannerAd />
            {showInterstitial && <InterstitialAd onClose={handleCloseInterstitial} />}
        </div>
    );
};

export default App;
