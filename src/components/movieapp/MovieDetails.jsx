import React from 'react'
import { useEffect, useState } from 'react'
import fetchMoives from '../../api/movieApi'
import { useParams } from 'react-router-dom'

const MovieDetails = () => {
  let [movies,setMovies]=useState([])
    useEffect(()=>{
        let fetchData=async()=>{
            let res=await fetchMoives();  //the return data cfrom fetching data from fetchmovies 
            setMovies(res);
        }
        fetchData()
    },[])

    //destructuring  the ID from url
    const {movieId}=useParams()
    console.log(movieId)

    let imgUrl='https://image.tmdb.org/t/p/w500'
    
    //logic for printing the details of clicked card
    let MovieDetails=movies.find(ele=>ele.id==movieId)
    console.log(MovieDetails)


  return (
    <div className='container p-3'>
      <div className="card mb-3" >
  <div className="row g-0">
    <div className="col-md-4">
      <img src={`${imgUrl}${MovieDetails?.poster_path}`} class="" alt="..." height={"300px"} width={"100%"}/>
    </div>
    <div className="col-md-8">
      <div className="card-body">
        <h5 className="card-title">{MovieDetails?.original_title}</h5>
        <p className="card-text">{MovieDetails?.overview}</p>
        <p className="card-text"><small class="text-body-secondary">{MovieDetails?.release_date}</small></p>
      </div>
    </div>
  </div>
</div>
      
    </div>
  )
}

export default MovieDetails
