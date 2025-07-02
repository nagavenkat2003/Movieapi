let API_KEY='e4b051388b2d98d421e9159f9583eb17'
let baseUrl='https://api.themoviedb.org/3'

//function foe fetching the data from TMDB API

const fetchMoives=async(type="popular")=>{
    let movies=await fetch(`${baseUrl}/movie/${type}?api_key=${API_KEY}`)
    let mdata=await movies.json()
    console.log(mdata.results)
    return mdata.results
}

export default fetchMoives
