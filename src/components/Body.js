import { useState, useEffect } from "react";
import Card from "./Card.js";
import Shimmer from "./Shimmer.js";
import { Link } from "react-router-dom";
import InfiniteScroll from "react-infinite-scroll-component";
import "@fortawesome/fontawesome-free";
import Newshimmer from "./Newshimmer.js";
import Footer from "./Footer.js";

const Body = () => {
  const [newList, setnewList] = useState([]);
  const [filteredrestaurant, setfilteredrestaurant] = useState([]);
  const [searchbox, setsearchbox] = useState("");
  const [food, setFood] = useState(null);
  const [nextOffset, setNextOffset] = useState(null);
  const [widgetOffset, setWidgetOffset] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  const LAT = 9.992326;
  const LNG = 76.2866894;

 useEffect(() => {
    fetch("http://localhost:3000/images")
      .then((res) => res.json())
      .then((data) => {console.log(data);setTimeout(() => {
        
        setFood({images:data})
      }, 2000);
  
    })
  }, []);
 

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      const res = await fetch(
        `https://www.swiggy.com/dapi/restaurants/list/v5?lat=${LAT}&lng=${LNG}&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING`
      );
      const json = await res.json();
      console.log("Initial data:", json);

      // Find the restaurant card block 
      const restaurants =
        json?.data?.cards?.find(
          (x) => x?.card?.card?.gridElements?.infoWithStyle?.restaurants
        )?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];

      const offset = json?.data?.pageOffset?.nextOffset;
      const widget = json?.data?.pageOffset?.widgetOffset;

      setnewList(restaurants);
      setfilteredrestaurant(restaurants);
      setNextOffset(offset);
      setWidgetOffset(widget);
    } catch (err) {
      console.error("❌ Error fetching initial data:", err);
    }
  };

  // ♾️ Load next pages safely
  const fetchMoreData = async () => {
    if (!nextOffset) {
      setHasMore(false);
      return;
    }

    try {
      const response = await fetch(
        "https://www.swiggy.com/dapi/restaurants/list/update",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            lat: LAT,
            lng: LNG,
            nextOffset,
            widgetOffset,
            filters: {},
            seoParams: {
              seoUrl: "https://www.swiggy.com/",
              pageType: "FOOD_HOMEPAGE",
            },
            page_type: "DESKTOP_WEB_LISTING",
          }),
        }
      );

      // 🧩 Handle bad HTTP response
      if (!response.ok) {
        console.warn("⚠️ HTTP error:", response.status);
        setHasMore(false);
        return;
      }

      const json = await response.json();

      // 🧩 Defensive null checks
      if (!json?.data?.cards) {
        console.warn("⚠️ Invalid data structure:", json);
        setHasMore(false);
        return;
      }

      // 🧩 Extract new restaurants
      const newRestaurants =
        json.data.cards
          .map((c) => c?.card?.card?.gridElements?.infoWithStyle?.restaurants)
          .filter(Boolean)
          .flat() || [];

      const newOffset = json?.data?.pageOffset?.nextOffset;
      const newWidget = json?.data?.pageOffset?.widgetOffset;

      if (newRestaurants.length === 0 || !newOffset) {
        return <Shimmer/>
        setHasMore(false);
       
      }

      // ✅ Append new restaurants to list
      setnewList((prev) => [...prev, ...newRestaurants]);
      setfilteredrestaurant((prev) => [...prev, ...newRestaurants]);
      setNextOffset(newOffset);
      setWidgetOffset(newWidget);  
    } catch (err) {
      
      
      setHasMore(false);
    }
  };

  // 🌀 Loading shimmer
//  if (!food || !food.images || food.images.length === 0) {
//   return <Newshimmer />;
// }

// if (newList.length === 0) {
  
//   return <Shimmer />;
// }


 return (
  <>
   

    {/* 🍴 Restaurant Cards Section */}
    <div className="cards">
      {/* 🔍 Search + Filter */}
      <div className="sort">
        <div className="search-container">
          <input
            type="text"
            className="ser"
            placeholder="Search for restaurants..."
            value={searchbox}
            onChange={(e) => setsearchbox(e.target.value)}
          />
          <button
            className="search-icon-button"
            onClick={() => {
              const filtered = newList.filter((res) =>
                res?.info?.name
                  ?.toLowerCase()
                  ?.includes(searchbox.toLowerCase())
              );
              setfilteredrestaurant(filtered);
            }}
          >
            <i className="fas fa-search"></i>
          </button>
        </div>

        <button
          className="click"
          onClick={() => {
            const filteredList = newList.filter(
              (res) => res?.info?.avgRating > 4.7
            );
            setfilteredrestaurant(filteredList);
          }}
        >
          Find top restaurants <i className="fa-solid fa-arrow-right"></i>
        </button>
      </div>
       {/* 🌮 Top Dishes Section */}
    <div className="topdishes-container">
      <h2 className="section-title">Top Dishes</h2>
      <ul className="scroll-container">
        {food && food.images ? (
          food.images.map((item) => (
            <li key={item.id}>
              <span className="dish-name">{item.name}</span>
              <img
                src={item.image}
                alt={`dish-${item.id}`}
                width="150"
                height="150"
                style={{ borderRadius: "12px", objectFit: "cover" }}
              />
            </li>
            
          ))
        ) : (
         <div> <Newshimmer/></div> 
        )}
        
      </ul>
    </div>


      {/* 🧾 Restaurant Cards */}
      <div className="card-container">
      
        {
        newList.length===0?(<Shimmer/>):(
        filteredrestaurant.map((restaurant, index) => (
          <Link
            className="card-link"
            key={index}
            to={"restaurants/" + restaurant.info.id}
          >
            <Card resData={restaurant} />
          </Link>
        )))}
      </div>
    </div>
    <div className="body-footer">
      <Footer/>
    </div>
  </>
);
};

export default Body;

