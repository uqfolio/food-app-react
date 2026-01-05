import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useEffect } from 'react';

const MealInfo = () => {
  const [info, setInfo] = useState ("");
  const {mealid} = useParams();
  console.log(mealid);

  useEffect(() => {
    const getInfo = async () => {
      const get = await fetch(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealid}`
      );
      const jsonData = await get.json();
      console.log(jsonData.meals[0]);
      setInfo(jsonData.meals[0]);
    };

    if (mealid) {
      getInfo();
    }
  }, [mealid]);
    
  
    
  
  return (
    <div className='mealInfo'>
       <img src={info.strMealThumb} />
       <div>
        <h1>{info.strMeal}</h1>
     
      <p>{info.strInstructions}</p>
       </div>
      
    </div>
  )
}

export default MealInfo