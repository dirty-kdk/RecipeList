import React, { useEffect, useState } from 'react';
import { useFavorites } from '../../hooks/useFavorites';
import { IRecipe } from '../../types/recipe';
import { RecipeService } from '../../api/RecipeService';
import { Loader } from '../../components/Loader/Loader';
import { RecipeCard } from '../../components/RecipeCard/RecipeCard';
import styles from './FavoritesPage.module.css';

export const FavoritesPage = () => {
    const { favorites } = useFavorites();
    const [recipes, setRecipes] = useState<IRecipe[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (favorites.length === 0) {
            setRecipes([]);
            return;
        }

        const fetchFavorites = async () => {
            try {
                setLoading(true);
                setError(null);
                const favoriteRecipesData = await Promise.all(
                    favorites.map(id => RecipeService.getById(id))
                );
                setRecipes(favoriteRecipesData.filter(recipe => recipe !== null) as IRecipe[]);
            } catch(e) {
                setError("Не удалось загрузить избранные рецепты.");
            } finally {
                setLoading(false);
            }
        };

        fetchFavorites();
    }, [favorites]);

    if(loading) return <Loader />;
    if(error) return <p style={{color: 'red', textAlign: 'center'}}>{error}</p>

    return (
        <div className={styles.favoritesPage}>
            <h1>Избранные рецепты</h1>
            {recipes.length > 0 ? (
                <div className={styles.recipeList}>
                    {recipes.map(recipe => (
                        <RecipeCard key={recipe.idMeal} recipe={recipe} />
                    ))}
                </div>
            ) : (
                <p>Вы пока не добавили ни одного рецепта в избранное.</p>
            )}
        </div>
    );

};