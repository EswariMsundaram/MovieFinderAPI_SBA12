// Define two routes and associate them with the controller functions:
// GET /search: This will handle movie searches.
// GET /movies/:id: This will fetch details for a specific movie.
// Export the router.

const axios=require('axios')

const BASE_URL= 'http://www.omdbapi.com/'

//=============
//Search Movies
//=============

const searchMovies=async(req,res)=>{
    
        const {title} =req.query;
        if(!title){
            return res.status(400).json({
                error: "Title query parameter is required"
            })
        }
        try{
        const response= await axios.get(BASE_URL,{
            params:{
                s:title,
                apikey:process.env.OMDB_API_KEY
            }
        })
       
        res.json(response.data)
    }catch(error){
        res.status(500).json({error:"Something went wrong"})
    }

}

//================
//Get Movies
//================
const getMovieDetails=async(req,res)=>{
    const movieId=req.params.id;

    try{
        const response= await axios.get(BASE_URL,{
            params:{
                i:movieId,
                apikey:process.env.OMDB_API_KEY
            }
        })
        res.json(response.data)
    }catch(error){
         res.status(500).json({error:"Unable to fetch movie details"})
    }
    
}

module.exports={
    searchMovies,
    getMovieDetails,
}