import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Category() {
  const URL1 = 'https://www.themealdb.com/api/json/v1/1/categories.php'
  const URL2 = 'https://www.themealdb.com/api/json/v1/1/filter.php?c='

  const [categories, setCategories] = useState([])
  const [activeCategory, setActiveCategory] = useState('')
  const [recipes, setRecipes] = useState([])

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const res = await fetch(URL1)
        const data = await res.json()
        setCategories(data.categories.slice(0, 9))
        setActiveCategory(data.categories[0].strCategory)
      } catch (error) {
        console.error('Error fetching categories:', error)
      }
    }
    fetchCategory()
  }, []);

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const res = await fetch(`${URL2}${activeCategory}`);
        const data = await res.json();
        setRecipes(data.meals);
      } catch (error) {
        console.error('Error fetching recipes:', error);
      }
    };
    if (activeCategory) fetchRecipes();
  }, [activeCategory]);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-center">Pick a Category</h2>

      <div className="flex flex-wrap justify-center gap-4 mb-8">
        {categories.map((cat) => (
          <button
            key={cat.idCategory}
            onClick={() => setActiveCategory(cat.strCategory)}
            className={`px-4 py-2 rounded border ${
              activeCategory === cat.strCategory
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-700'
            }`}
          >
            {cat.strCategory}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {recipes?.map((recipe) => (
          <div key={recipe.idMeal} className="text-center">
            <Link to={`/recipe/${recipe.idMeal}`}>
              <img
                src={recipe.strMealThumb}
                alt={recipe.strMeal}
                className="w-full h-48 object-cover rounded-lg mb-2"
              />
            </Link>
            <h3 className="text-lg font-semibold">{recipe.strMeal}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}