import React, { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';

export default function Search() {
  const [results, setResults] = useState([]);
  const location = useLocation();
  const query = new URLSearchParams(location.search).get('query');

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
        const data = await res.json();
        setResults(data.meals || []);
      } catch (error) {
        console.error('Search error:', error);
      }
    };
    if (query) fetchResults();
  }, [query]);

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
  Search Results for "<span className="text-blue-500">{query}</span>"
</h2>
      {results.length === 0 ? (
        <p>No recipes found.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {results.map((meal) => (
            <div key={meal.idMeal} className="text-center">
              <Link to={`/recipe/${meal.idMeal}`}>
                <img
                  src={meal.strMealThumb}
                  alt={meal.strMeal}
                  className="w-full h-48 object-cover rounded-lg mb-2"
                />
              </Link>
              <h3 className="text-lg font-semibold">{meal.strMeal}</h3>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}