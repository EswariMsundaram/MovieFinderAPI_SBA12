const express=require('express')
const movieRouter=express.Router();
const {getMovieDetails,searchMovies}=require('../controllers/movieController.js')

//Routes

/**
 * GET/api/movies/
 */
movieRouter.get('/',(req,res)=>{
    res.send('Sending all movies...')
})


/**
 * GET/api/search
 */

movieRouter.get('/search',searchMovies)

/**
 * GET/api/movies/:id
 */

movieRouter.get('/movies/:id', getMovieDetails)


module.exports=movieRouter