import React from 'react';
import { Link } from 'react-router-dom';
import { IRecipe } from '../../types/recipe';
import styles from './RecipeCard.module.css';

interface RecipeCardProps {
    recipe: IRecipe;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({ recipe }) => {
    return (
        <Link to={`/recipe/${recipe.idMeal}`} className={styles.recipeLink}>
            <div className={styles.recipeCard}>
                <img src={recipe.strMealThumb} alt={recipe.strMeal} />
                <h3>{recipe.strMeal}</h3>
            </div>
        </Link>
    );
};