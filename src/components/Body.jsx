import { useEffect, useState } from "react"
import RestaurantCard from "./RestaurantCard"

import { Link } from "react-router-dom"
import useFetch from "../hooks/useFetch"


const Body = () => {
  
  const restaurants = useFetch();
  console.log(restaurants);
  const [restroList,setRestroList] = useState([])
  const [search,setSearch] = useState("")

  useEffect(()=>{
setRestroList(restaurants)
  },[restaurants])



  



const handleTopRated = ()=>{
  const topRated = restaurants.filter((data) => (data.info.avgRating > 4.5))
  // console.log(topRated);
  setRestroList(topRated)
  
}

const handleClear = ()=>{
  setRestroList(restaurants)
  setSearch("")
  
}
const handleSearch = ()=>{
  const searchRestro = restaurants.filter((data) => data.info.name.toLowerCase().includes(search.toLowerCase()))
  // console.log(searchRestro);
  setRestroList(searchRestro)
  
}

  
  return (
    <div className="body-container">
      <div className="search">
        <div>
          <input type="text" placeholder="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          />
        <button onClick={handleSearch}>search</button>
        </div>
      <button onClick={handleTopRated}>Top Rated</button>
      <button onClick={handleClear}>clear</button>
      </div>
      <div className="restro-details">
       {
        restroList.map((data) => (
          <Link  key={data?.info?.id}
          to={`/restaurant/${data?.info?.id}`}
          >
          <RestaurantCard resObj={data} />
          </Link>
        ))
       }
      </div>

    </div>
  )
}

export default Body
