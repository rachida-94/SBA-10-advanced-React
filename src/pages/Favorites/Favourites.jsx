import React, { useEffect, useState } from 'react';
import { AiOutlineArrowRight, AiOutlineArrowLeft } from 'react-icons/ai';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import useLocalStorage from '../../component/UseLocalStorage/UseLOcalStorage';

export default function Favourites() {
  const URL = 'https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood'
 const [favorites, setFavorites] = useLocalStorage('favorites', []);

  const [recipes, setRecipes] = useState([])
  
  const [showRecipe, setShowRecipe] = useState(0)

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const res = await fetch(URL)
        const data = await res.json()
        setRecipes(data.meals.slice(0, 8))
      } catch (error) {
        console.error(error);
      }
    };
    fetchRecipes();
  }, []);

  const toggleFavorite = (recipe) => {
    const isFav = favorites.some((fav) => fav.idMeal === recipe.idMeal);
    if (isFav) {
      setFavorites(favorites.filter((fav) => fav.idMeal !== recipe.idMeal));
    } else {
      setFavorites([...favorites, recipe]);
    }
  };

  const handleArrow = (direction) => {
    if (direction === 'left') {
      setShowRecipe((prev) => (prev === 0 ? recipes.length - 1 : prev - 1));
    }
    if (direction === 'right') {
      setShowRecipe((prev) => (prev === recipes.length - 1 ? 0 : prev + 1));
    }
  };

  const recipeFavorite = (id) => favorites.some((fav) => fav.idMeal === id);

  return (
    <div className="p-6">
      
      <h2 className="text-2xl font-bold mb-6">Your favourites recipes</h2>

      <div className="relative w-[750px] overflow-hidden mx-auto">
        <AiOutlineArrowLeft
          onClick={() => handleArrow('left')}
          className="absolute left-2 top-1/2 transform -translate-y-1/2 text-2xl cursor-pointer z-10"
        />

        <div
          className="flex transition-transform duration-300"
          style={{ transform: `translateX(-${showRecipe * 750}px)` }}
        >
          {recipes.map((recipe) => (
            <div
              key={recipe.idMeal}
              className="min-w-[750px] p-4 flex flex-col items-center justify-center"
            >
              <img
                src={recipe.strMealThumb}
                alt={recipe.strMeal}
                className="w-64 h-64 object-cover rounded-lg mb-4"
              />
              <h3 className="text-lg font-semibold mb-2">{recipe.strMeal}</h3>
              <button onClick={() => toggleFavorite(recipe)}>
                {recipeFavorite(recipe.idMeal) ? (
                  <FaHeart className="text-red-500 text-xl" />
                ) : (
                  <FaRegHeart className="text-gray-400 text-xl" />
                )}
              </button>
            </div>
          ))}


          
        </div>

        
        <h3 className="text-xl font-bold mt-8 mb-4">Your Favorite Recipes</h3>
{favorites.length === 0 ? (
  <p className="text-gray-500">You haven’t added any favorites yet.</p>
) : (
  <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
    {favorites.map((fav) => (
      <div key={fav.idMeal} className="text-center">
        <img
          src={fav.strMealThumb}
          alt={fav.strMeal}
          className="w-full h-48 object-cover rounded-lg mb-2"
        />
        <h3 className="text-lg font-semibold">{fav.strMeal}</h3>
      </div>
    ))}
  </div>
)}

        <AiOutlineArrowRight
          onClick={() => handleArrow('right')}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 text-2xl cursor-pointer z-10"
        />
      </div>

      
      <div className="flex justify-center mt-4 gap-2">
        {recipes.map((_, index) => (
          <div
            key={index}
            onClick={() => setShowRecipe(index)}
            className={`w-3 h-3 rounded-full cursor-pointer ${
              showRecipe === index ? 'bg-blue-500' : 'bg-gray-300'
            }`}
          ></div>
        ))}
      </div>
    </div>
  );
}