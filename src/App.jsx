import "./App.css"
import "./index.css"
import WatchList from "./componets/WatchList";
import Navbar from "./componets/Navbar";
import Movies from "./componets/Movies";
import Banner from "./componets/Banner";
import { BrowserRouter,Routes,Route } from "react-router-dom"
import { useEffect, useState } from "react";

function App(){

  let [watchlist , setWatchlist] = useState([])

  let handleAddtoWatchlist =(movieObj)=>{
    let newWatchList = [...watchlist ,movieObj]
    localStorage.setItem('moviesApp' , JSON.stringify(newWatchList))
    setWatchlist(newWatchList);
    console.log(newWatchList)
  }
  let handleRemoveFromWatchlist = (movieObj)=>{
    let filteredWatchlist = watchlist.filter((movie)=>{
      return movie.id !== movieObj.id
    })
    setWatchlist(filteredWatchlist);
    localStorage.setItem('moviesApp' , JSON.stringify(filteredWatchlist))
    console.log(filteredWatchlist);
  }

  useEffect(()=>{
    let moviesFromLocalStorage = localStorage.getItem('moviesApp')
    if(!moviesFromLocalStorage){
      return
    }
    setWatchlist(JSON.parse(moviesFromLocalStorage))
  },[])

  return(
    <div className="tbody">
     <BrowserRouter>
      <Navbar/>

      <Routes> 
        <Route path='/' element={
          <>
          <Banner/> 
          <Movies watchlist={watchlist}  handleAddtoWatchlist={handleAddtoWatchlist} handleRemoveFromWatchlist={handleRemoveFromWatchlist} />
          </>}/>
        <Route path="watchlist" element={<WatchList watchlist={watchlist} setWatchlist={setWatchlist} handleRemoveFromWatchlist={handleRemoveFromWatchlist} />}/>
      </Routes>
     </BrowserRouter>
     
    </div>
  )
}
export default App;