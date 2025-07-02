import { useEffect, useState } from 'react'
import React from 'react'
import fetchMoives from '../../api/movieApi'
import MovieCard from './MovieCard'

const MovieList = () => {
    let [movies,setMovies]=useState([])
    useEffect(()=>{
        let fetchData=async()=>{
            let res=await fetchMoives();  //the return data cfrom fetching data from fetchmovies 
            setMovies(res);
        }
        fetchData()
    },[])
    fetchMoives()
  return (
    <div className='container'>
        <div className='row p-2 ' >
            {
                movies?.map((movie)=>(
                    <MovieCard {...movie}/>
                ))
            }
        </div>
      
    </div>
  )
}

export default MovieList
