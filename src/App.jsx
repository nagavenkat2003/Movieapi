import React, { Suspense } from 'react'
import MovieList from './components/movieapp/MovieList'
import MovieDetails from './components/movieapp/MovieDetails'
import { Route, Routes, Navigate } from 'react-router-dom'
import Nabar from './components/common/Navbar'



const App = () => {
  return (
    <>
       <Nabar/>
      <Suspense fallback={<div className='text-center mt-5'><h1>loading...</h1></div>}>
        
        <Routes>
        {/* Default route : localHost:5173/ */}
        {/* let Home= React.lazy(()=>import('../pages/Home')) */}
        <Route path='/' element={<Navigate to={'/movies'} replace/>}/>
        <Route path='/movies' element={<MovieList/>}/>
        <Route path='/movies/:movieId' element={<MovieDetails/>}/>
      </Routes>
      </Suspense>
    </>
  )
}

export default App
