import React, { useEffect, useState } from 'react';
import { RecipeService } from '../../api/RecipeService';
import { IRecipe } from '../../types/recipe';
import styles from './HomePage.module.css';
import { useDebounce } from '../../hooks/useDebounce';
import { RecipeCard } from '../../components/RecipeCard/RecipeCard';
import { Loader } from '../../components/Loader/Loader'; 


export const HomePage = () => {
  const [recipes, setRecipes] = useState<IRecipe[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchInitialRecipes = async () => {
        try {
            setLoading(true); 
            setError(null);
            const data = await RecipeService.getByFirstLetter('a');
            setRecipes(data);
        } catch (e) {
            setError('Не удалось загрузить данные. Попробуйте позже.'); 
        } finally {
            setLoading(false); 
        }
    };
    fetchInitialRecipes();
}, []);

  useEffect(() => {
    if (debouncedSearchTerm === '') {
        return;
    }

    const fetchRecipes = async () => {
        try {
            setLoading(true); 
            setError(null);
            const data = await RecipeService.getByName(debouncedSearchTerm);
            setRecipes(data);
        } catch (e) {
            setError('Ошибка при поиске. Попробуйте еще раз.'); 
        } finally {
            setLoading(false); 
        }
    };
    
    fetchRecipes();
  }, [debouncedSearchTerm]);
  
  useEffect(() => {
    const fetchInitialRecipes = async () =>{
      const data = await RecipeService.getByFirstLetter('a');
      setRecipes(data);
    };
    fetchInitialRecipes();
  }, []);

  useEffect(() => {
    if (debouncedSearchTerm) {
      const fetchRecipes = async () => {
        try {
          const data = await RecipeService.getByName(debouncedSearchTerm);
          setRecipes(data);
        } catch (error) {
          console.error("Ошибка при поиске рецептов:", error);
        }
      };
      fetchRecipes();
    } else {
      const fetchInitialRecipes = async () => {
        const data = await RecipeService.getByFirstLetter('a');
        setRecipes(data);
      };
      fetchInitialRecipes();
    }
  }, [debouncedSearchTerm]); 

  return (
    <div className={styles.homePage}>
      <h1>Список рецептов</h1>
      
      <div className={styles.searchBar}>
        <input type="text"
        placeholder='Введите название блюда...'
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className={styles.searchInput}
        />
      </div>

      {loading && <Loader />}

      {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}

      {!loading && !error && recipes.length === 0 && debouncedSearchTerm && (
        <p style={{ textAlign: 'center' }}>По вашему запросу ничего не найдено.</p>
      )}

      <div className={styles.recipeList}>
        {recipes.map(recipe => (
          <RecipeCard key={recipe.idMeal} recipe={recipe} />
        ))}
      </div>
    </div>
  );
};