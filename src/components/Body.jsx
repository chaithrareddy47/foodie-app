import { useEffect, useState } from "react"
import RestaurantCard from "./RestaurantCard"
import { SWIGGY_URL } from "../utils/data"
import { Link } from "react-router-dom"


const Body = () => {
  const [restroList,setRestroList] = useState([])
  const [allRestro,setAllRestro] = useState([])
  const [search,setSearch] = useState("")

  

useEffect(()=>{
  const fetchCardData=async()=>{
   const data = await fetch(SWIGGY_URL)
   const response = await data.json()
   const findData = response?.data?.data?.cards.find((data) => (data?.card?.card?.gridElements))
  //  console.log(findData);
   const restaurantData = findData?.card?.card?.gridElements?.infoWithStyle?.restaurants
   console.log(restaurantData);
   setAllRestro(restaurantData)
   setRestroList(restaurantData)
  }
  fetchCardData()
},[])

const handleTopRated = ()=>{
  const topRated = allRestro.filter((data) => (data.info.avgRating > 4.5))
  console.log(topRated);
  setRestroList(topRated)
  
}

const handleClear = ()=>{
  setRestroList(allRestro)
  setSearch("")
  
}
const handleSearch = ()=>{
  const searchRestro = allRestro.filter((data) => data.info.name.toLowerCase().includes(search.toLowerCase()))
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
