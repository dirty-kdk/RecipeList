import { useState, useEffect } from 'react';

const FAVORITES_KEY = 'recipeFavorites';

export const useFavorites = () => {
    const [favorites, setFavorites] = useState<string[]>(() => {
        try {
            const storedFavorites = localStorage.getItem(FAVORITES_KEY);
            return storedFavorites ? JSON.parse(storedFavorites) : [];
        } catch(error) {
            console.error("Ошибка при чтении из localStorage", error);
            return [];
        }
    });

    useEffect (() => {
        try {
            localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
        } catch(error) {
            console.error('Ошибка при записи в localStorage', error);
        }
    }, [favorites]);

    const addFavorite = (id: string) => {
        if (!favorites.includes(id)) {
            setFavorites(prev => [...prev, id]);
        }
    };

    const removeFavorite = (id:string) => {
        setFavorites(prev => prev.filter(favId => favId !== id));
    };

    return { favorites, addFavorite, removeFavorite }
}