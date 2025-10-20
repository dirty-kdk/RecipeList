import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { IRecipe } from '../../types/recipe';
import { RecipeService } from '../../api/RecipeService';
import styles from './RecipePage.module.css'
import { Loader } from '../../components/Loader/Loader'; 
import { useFavorites } from '../../hooks/useFavorites';

export const RecipePage = () => {
    const { id } = useParams<{ id: string }>();
    const [recipe, setRecipe] = useState<IRecipe | null>(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const { favorites, addFavorite, removeFavorite } = useFavorites();

    const [ingredients, setIngredients] = useState<string[]>([]);

    const isFavorite = id ? favorites.includes(id) : false;

    const handleFavoriteClick = () => {
        if (!id) return;
        if (isFavorite) {
            removeFavorite(id);
        } else {
            addFavorite(id);
        }
    }

    useEffect(() => {
    if (id) {
      const fetchRecipe = async () => {
        try {
          setLoading(true); 
          setError(null);
          const data = await RecipeService.getById(id);
          setRecipe(data);
          if (data) {
              const ingredientsList = [];
              // API отдает до 20 ингредиентов
              for (let i = 1; i <= 20; i++) {
                  const ingredient = data[`strIngredient${i}` as keyof IRecipe];
                  const measure = data[`strMeasure${i}` as keyof IRecipe];
                  if (ingredient) {
                      ingredientsList.push(`${ingredient} - ${measure}`);
                  }
              }
              setIngredients(ingredientsList);
          }
        } catch (e) {
          setError('Не удалось загрузить рецепт.');
        } finally {
          setLoading(false);
        }
      };
      fetchRecipe();
    } else {
      setLoading(false);
      setError('ID рецепта не найден в адресной строке.');
    }
  }, [id]);

    useEffect(() => {
        if (id) {
            const fetchRecipe = async () => {
                const data = await RecipeService.getById(id);
                setRecipe(data);
            };
            
            fetchRecipe();
        }
    }, [id]);

    if (loading) {
        return <Loader />;
    }

    if (error) {
        return <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>;
    }

    if (!recipe) {
        return <p style={{ textAlign: 'center' }}>Рецепт не найден.</p>
    }

    return (
        <div className={styles.recipePage}>
            <h1>{recipe.strMeal}</h1>
            <div className={styles.gridContainer}>
        <div className={styles.leftColumn}>
          <img src={recipe.strMealThumb} alt={recipe.strMeal} />
          <h2>Ингредиенты</h2>
          <ul className={styles.ingredientsList}>
            {ingredients.map((ing, index) => (
              <li key={index}>{ing}</li>
            ))}
          </ul>
        </div>
        <div className={styles.rightColumn}>
            <button onClick={handleFavoriteClick} className={styles.favButton}>
                {isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
            </button>
          <h2>Инструкция</h2>
          <p className={styles.instructions}>{recipe.strInstructions}</p>
        </div>
      </div>
        </div>
        
    );
};