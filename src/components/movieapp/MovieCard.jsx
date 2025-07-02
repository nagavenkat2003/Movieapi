import React from 'react'
let imgUrl='https://image.tmdb.org/t/p/w500'
import { Link } from 'react-router-dom'

const MovieCard = (props) => {
    console.log(props)
    let {title,poster_path,overview,id}=props
  return (
    <div className="col-12 col-sm-12 col-md-3 col-lg-3 shadow ">
        <Link className="nav-link" to={`/movies/${id}`} >
        <div className='card my-2 border-warning'  >
        <img src={`${imgUrl}${poster_path}`} alt={title} width={"100%"} height={"150px"} />
        <div className='card-body shadow'> 
            <h3 className='card-title'>{title}</h3>
            <p>{overview.slice(0,60)}....</p>
        </div>      
    </div>
        </Link>
    </div>
  )
}

export default MovieCard
