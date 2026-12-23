import { CDN_URL } from "../utils/cdn"


const RestaurantCard = ({resObj}) => {
    const {name,cloudinaryImageId,cuisines,avgRating} = resObj?.info
  return (
    <div className="restro-card">
      <div>
        <img src={`${CDN_URL}${cloudinaryImageId}`}
        className="img"
        alt={`${name}`}
        />
      </div>
      <div>
        <p>{name}</p>
        <p>{cuisines.join(", ")}</p>
        <p>{avgRating}</p>
      </div>
    </div>
  )
}

export default RestaurantCard
