import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import useLocalStorage from '../../component/UseLocalStorage/UseLOcalStorage';

export default function Recipe() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState('');
  const [ingredients, setIngredients] = useState([]);
  const [measures, setMeasures] = useState([]);
  const [favorites, setFavorites] = useLocalStorage('favorites', []);

  const URL_RECIPE = 'https://www.themealdb.com/api/json/v1/1/lookup.php?i=';

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const res = await fetch(`${URL_RECIPE}${id}`);
        const data = await res.json();
        const meal = data.meals[0];
        setRecipe(meal);

        const ing = [];
        const meas = [];

        Object.keys(meal).forEach((key) => {
          if (key.includes('strIngredient') && meal[key]) ing.push(meal[key]);
          if (key.includes('strMeasure') && meal[key]) meas.push(meal[key]);
        });

        setIngredients(ing);
        setMeasures(meas);
      } catch (error) {
        console.error(error);
      }
    };
    fetchRecipe();
  }, [id]);

  const isFavorite = favorites.some((fav) => fav.idMeal === recipe.idMeal);
  const toggleFavorite = () => {
    if (isFavorite) {
      setFavorites(favorites.filter((fav) => fav.idMeal !== recipe.idMeal));
    } else {
      setFavorites([...favorites, recipe]);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Recipe Details</h2>

      <div className="flex flex-col items-center">
        <img
          src={recipe?.strMealThumb}
          alt={recipe?.strMeal}
          className="w-64 h-64 object-cover rounded mb-4"
        />
        <h3 className="text-xl font-semibold mb-2">{recipe?.strMeal}</h3>

        <button onClick={toggleFavorite} className="mb-4">
          {isFavorite ? (
            <FaHeart className="text-red-500 text-xl" />
          ) : (
            <FaRegHeart className="text-gray-400 text-xl" />
          )}
        </button>

        <h4 className="text-lg font-bold mb-2">Ingredients & Measures</h4>
        <div className="space-y-1 text-gray-700">
          {ingredients.map((ingredient, i) => (
            <div key={i}>
              {ingredient} — {measures[i]}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}