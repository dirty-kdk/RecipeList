import axios from 'axios';
import { IRecipe } from '../types/recipe';

const API_URL = 'https://www.themealdb.com/api/json/v1/1/';

interface IApiResponse {
  meals: IRecipe[] | null;
}

export const RecipeService = {
  async getByFirstLetter(letter: string) {
    const response = await axios.get<IApiResponse>(`${API_URL}search.php?f=${letter}`);
    return response.data.meals || [];
  },

  async getByName(name: string) {
  const response = await axios.get<IApiResponse>(`${API_URL}search.php?s=${name}`); // Обратные кавычки
  return response.data.meals || [];
  },

  async getById(id: string) {
    const response = await axios.get<IApiResponse>(`${API_URL}lookup.php?i=${id}`);
    return response.data.meals ? response.data.meals[0] : null;
  }
};