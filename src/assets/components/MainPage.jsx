import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';
import Mealcards from './Mealcards';

const MainPage = () => {
    const [data, setData]= useState ([]);
    const [search, setSearch] = useState ("");

    useEffect(() => {
    const fetchDefaultMeals = async () => {
      const res = await fetch(
        "https://www.themealdb.com/api/json/v1/1/search.php?s=chicken" 
      );
      const json = await res.json();
      setData(json.meals);
    };

    fetchDefaultMeals(); 
  }, []);

    const handleInput = (event) => {
        setSearch (event.target.value)
    }
  
  const myFunc = async (e) => {
    e.preventDefault();
    const get = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`);
    const jsonData = await get.json()
    console.log(jsonData.meals)
    setData(jsonData.meals)

    setSearch("");
  }

  console.log(data);
  return (
    <div className='container'>
      <form onSubmit={myFunc} action="">
        <div className='searchBar'>
            <input onChange={handleInput} type="text" placeholder='Search (e.g. Chicken, Cake...)' value={search} />
            <button onClick={myFunc}>Search</button>
        </div>
        </form>
        <div>
            <Mealcards detail={data}/>
        </div>
    </div>
  )
}

export default MainPage