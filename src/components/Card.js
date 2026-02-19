import {CDN_links} from "../utils/constants.js" 
const Card=(props)=>
{
    const {resData}=props;
    return(
      <div className="all">
        <div className="card">
  <img
    className="card-img"
    src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/${resData.info.cloudinaryImageId}`}
    alt={resData.info.name}
  />
  <div className="card-content">
    <h1 className="card-title">{resData.info.name}</h1>
    <h2 className="card-subtitle">{resData.info.locality}</h2>
    <p className="card-cost">{resData.info.costForTwo}</p>
    <p className="card-rating">⭐ {resData.info.avgRating}</p>
    <p className="card-cuisines">{resData.info.cuisines.join(",")}</p>
  </div>
</div>
</div>
    );
}
export default Card;