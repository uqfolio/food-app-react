import MainPage from './assets/components/Mainpage'
import MealInfo from './assets/components/MealInfo'
import Mealcards from './assets/components/Mealcards'
import { Route, Routes } from 'react-router-dom'
import './App.css'
import { useState } from 'react'


function App() {
  

  return (
    <>
      {/* <MainPage/> */}

      <Routes>
        <Route path='/' element={<MainPage/>}/>
        <Route path='/:mealid' element={<MealInfo/>}></Route>
      </Routes>
      
     
    </>
  )
}

export default App
