import React from "react";
import MovieCard from "./MovieCard";
import { useEffect } from "react";
import axios from 'axios'
import { useState } from "react";
import Pagination from "./Pagination";

function Movies({handleAddtoWatchlist ,handleRemoveFromWatchlist ,watchlist}){

    const [movies, setMovies] = useState([])
    const [pageNo , setPageNo ] = useState(1)

    const handlePrev = () =>{
        if(pageNo===1){
            setPageNo(pageNo)
        }else{
            setPageNo(pageNo-1)
        }
        
    }
    const handleNext = () =>{
        setPageNo(pageNo+1)
    }


    useEffect(()=>{
        axios.get(`https://api.themoviedb.org/3/movie/popular?api_key=3eb00d7e71eefc577c83af35cd69f902&language=en-US&page=${pageNo}`).then(function(res){
     // console.log(res.data.results)
            setMovies(res.data.results)
        })
    },[pageNo])
    return(
        <div>
           <div className="text-2xl m-5 font-bold text-center">
            Trending Movies
           </div>
           <div className="flex flex-row flex-wrap justify-around ">
            {movies.map((movieObj)=>{
                return <MovieCard key={movieObj.id}movieObj={movieObj} poster_path={movieObj.poster_path} name={movieObj.title} handleAddtoWatchlist={handleAddtoWatchlist} handleRemoveFromWatchlist={handleRemoveFromWatchlist} watchlist={watchlist}/>
            })}
           </div>
           <Pagination handleNext={handleNext} handlePrev={handlePrev} pageNo={pageNo}/>
        </div>
    )
}
export default Movies;