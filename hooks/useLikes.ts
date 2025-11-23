import { useState, useEffect, useCallback } from 'react';

const LIKES_KEY_PREFIX = 'recipe_likes_';
const LIKED_STATUS_KEY_PREFIX = 'recipe_liked_status_';

const useLikes = (recipeTitle: string) => {
    const likesKey = LIKES_KEY_PREFIX + recipeTitle;
    const likedStatusKey = LIKED_STATUS_KEY_PREFIX + recipeTitle;

    const [likes, setLikes] = useState<number>(() => {
        try {
            const storedLikes = window.localStorage.getItem(likesKey);
            return storedLikes ? parseInt(storedLikes, 10) : 0;
        } catch {
            return 0;
        }
    });

    const [hasLiked, setHasLiked] = useState<boolean>(() => {
         try {
            const storedLikedStatus = window.localStorage.getItem(likedStatusKey);
            return storedLikedStatus === 'true';
        } catch {
            return false;
        }
    });

    const addLike = useCallback(() => {
        if (!hasLiked) {
            const newLikes = likes + 1;
            setLikes(newLikes);
            setHasLiked(true);
            try {
                window.localStorage.setItem(likesKey, newLikes.toString());
                window.localStorage.setItem(likedStatusKey, 'true');
            } catch (error) {
                 console.error('Could not save like to localStorage', error);
            }
        }
    }, [hasLiked, likes, likesKey, likedStatusKey]);
    
    return { likes, hasLiked, addLike };
};

export default useLikes;
