import { useState,useEffect } from "react"
import { SWIGGY_URL } from "../utils/data"

const useFetch = ()=>{
    const [allRestro,setAllRestro] = useState([])
    
    useEffect(()=>{
      const fetchCardData=async()=>{
       try{
    const data = await fetch(SWIGGY_URL)
    
    if(!data.ok){
      throw new Error("Something went wrong")
    }
       const response = await data.json()
    
       const findData = response?.data?.data?.cards.find((data) => (data?.card?.card?.gridElements))
      //  console.log(findData);
       const restaurantData = findData?.card?.card?.gridElements?.infoWithStyle?.restaurants
       console.log(restaurantData);
       setAllRestro(restaurantData)
      
       }catch(err){
        console.log(err.message);
        
       }
      }
      fetchCardData()
    },[])
    return allRestro;
}

export default useFetch;