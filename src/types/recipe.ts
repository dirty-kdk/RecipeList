export interface IRecipe {
  idMeal: string;
  strMeal: string; // Название блюда
  strInstructions: string; // Инструкция
  strMealThumb: string; // Ссылка на изображение
  
  strCategory?: string; // Категория
  strArea?: string; // Кухня (страна)
}