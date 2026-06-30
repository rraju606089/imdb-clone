import React from "react";
import WatchList from "./WatchList";
//import { parsePath } from "react-router-dom";

function MovieCard({
  movieObj,
  poster_path,
  name,
  handleAddtoWatchlist,
  handleRemoveFromWatchlist,
  watchlist,
}) {
  function doesContain(movieObj) {
    for (let i = 0; i < watchlist.length; i++) {
      if (watchlist[i].id == movieObj.id) {
        return true;
      }
    }
    return false;
  }
  return (
    <div
      className="hover:font-bold h-[50vh] w-[200px] bg-center bg-cover rounded-xl hover:cursor-pointer hover:scale-110 duration-300 m-3 overflow-hidden flex flex-col justify-between items-end "
      style={{
        backgroundImage: `url(https://image.tmdb.org/t/p/original/${poster_path})`,
      }}
    >
      {doesContain(movieObj) ? (
        <div onClick={()=> handleRemoveFromWatchlist(movieObj)} className="m-4 flex justify-center h-8 w-8 items-center rounded-lg bg-gray-900/60">&#10060;</div>
      ) : (
        <div
          onClick={() => handleAddtoWatchlist(movieObj)}
          className="m-4 flex justify-center h-8 w-8 items-center rounded-lg bg-gray-900/60" cursor-pointer
        >
          &#128525;
        </div>
      )}

      <div className=" mb-3 text-white text-s w-full p-2 text-center bg-gray-900/60 ">
        {name}
      </div>
    </div>
  );
}
export default MovieCard;
