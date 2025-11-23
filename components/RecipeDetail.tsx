import React, { useState } from 'react';
import { Recipe } from '../types';
import useSound from '../hooks/useSound';
import { CLICK_SOUND_URL } from '../assets/clickSound';
import useFavorites from '../hooks/useFavorites';
import useLikes from '../hooks/useLikes';

interface RecipeDetailProps {
    recipe: Recipe;
}

const RecipeSection: React.FC<{ title: string; icon: string; children: React.ReactNode }> = ({ title, icon, children }) => (
    <div className="mb-6">
        <h3 className="text-white bg-success font-bold w-full md:w-3/4 py-2 px-5 border-b-4 border-primary-dark rounded-tr-3xl rounded-bl-xl shadow-md text-lg uppercase flex items-center">
            <i className={`fas ${icon} mr-3`}></i>{title}
        </h3>
        <div className="mt-3 p-4 border-2 border-dashed border-yellow-500 bg-accent-light rounded-lg whitespace-pre-line">
            {children}
        </div>
    </div>
);

const RecipeDetail: React.FC<RecipeDetailProps> = ({ recipe }) => {
    const [copyStatus, setCopyStatus] = useState('');
    const playClickSound = useSound(CLICK_SOUND_URL);
    const { addFavorite, removeFavorite, isFavorite } = useFavorites();
    const { likes, addLike, hasLiked } = useLikes(recipe.title);

    const isSaved = isFavorite(recipe.title);

    const getVimeoEmbedUrl = (url?: string): string | null => {
        if (!url) return null;
        const match = url.match(/vimeo\.com\/(\d+)/);
        return match ? `https://player.vimeo.com/video/${match[1]}` : null;
    };

    const vimeoEmbedUrl = getVimeoEmbedUrl(recipe.videoUrl);

    const handleShare = async () => {
        playClickSound();
        const shareData = {
            title: recipe.title,
            text: `Check out this recipe for ${recipe.title}!`,
            url: window.location.href,
        };

        if (navigator.share) {
            try {
                await navigator.share(shareData);
            } catch (err) {
                console.error('Error sharing:', err);
            }
        } else {
            navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
            setCopyStatus('Link copied to clipboard!');
            setTimeout(() => setCopyStatus(''), 2000);
        }
    };

    const handleSaveToggle = () => {
        playClickSound();
        if (isSaved) {
            removeFavorite(recipe.title);
        } else {
            addFavorite(recipe);
        }
    };

    const handleLike = () => {
        if (!hasLiked) {
            playClickSound();
            addLike();
        }
    };

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-4 md:p-6 my-6">
            <h2 className="text-3xl md:text-4xl font-bold text-primary dark:text-primary-dark mb-4">{recipe.title}</h2>
            
            <div className="flex items-center space-x-4 mb-4">
                <button onClick={handleLike} disabled={hasLiked} className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed">
                    <i className={`fas fa-thumbs-up text-xl ${hasLiked ? 'text-blue-500' : 'text-gray-500'}`}></i>
                    <span>{likes}</span>
                </button>
                 <button onClick={handleSaveToggle} className="flex items-center space-x-2 text-gray-600 dark:text-gray-300">
                    <i className={`fas fa-heart text-xl transition-colors ${isSaved ? 'text-red-500' : 'text-gray-500'}`}></i>
                    <span>{isSaved ? 'Saved' : 'Save'}</span>
                </button>
                 <button onClick={handleShare} className="flex items-center space-x-2 text-gray-600 dark:text-gray-300">
                    <i className="fas fa-share-alt text-xl text-gray-500"></i>
                    <span>Share</span>
                </button>
            </div>
            
            {copyStatus && <div className="text-center text-green-500 mb-4 animate-pulse">{copyStatus}</div>}
            
            <img src={recipe.imageUrl} alt={recipe.title} className="w-full h-auto max-h-96 object-cover rounded-lg mb-6 shadow-md" />
            
            <RecipeSection title="Preparation Time" icon="fa-clock">
                {recipe.prepTime}
            </RecipeSection>
            
            <RecipeSection title="Ingredients" icon="fa-list-check">
                {recipe.ingredients}
            </RecipeSection>

            <RecipeSection title="Method" icon="fa-person-chalkboard">
                {recipe.method}
            </RecipeSection>

            <RecipeSection title="Tips" icon="fa-lightbulb">
                {recipe.tips}
            </RecipeSection>

            {vimeoEmbedUrl && (
                <RecipeSection title="Watch Video" icon="fa-video">
                     <div className="relative w-full" style={{paddingBottom: '56.25%'}}>
                        <iframe 
                            src={vimeoEmbedUrl} 
                            frameBorder="0" 
                            allow="autoplay; fullscreen; picture-in-picture" 
                            allowFullScreen
                            className="absolute top-0 left-0 w-full h-full rounded-md"
                            title={`${recipe.title} Video`}>
                        </iframe>
                    </div>
                </RecipeSection>
            )}
        </div>
    );
};

export default RecipeDetail;
