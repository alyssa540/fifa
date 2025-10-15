import React from 'react';
import Carousel from 'react-bootstrap/Carousel';



const Homepage = () => {
    return (
        <div>
         <div id="carouselExample" className="carousel slide">
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1506830/capsule_616x353.jpg?t=1712678728" className="d-block w-100" alt="..." />
    </div>
    <div className="carousel-item">
      <img src="https://cdn.vanguardngr.com/wp-content/uploads/2019/11/FIFA_Logo_1050x700.jpg" className="d-block w-100" alt="..." />
    </div>
    <div className="carousel-item">
      <img src="https://i0.wp.com/www.oceaniafootball.com/cms/wp-content/uploads/2024/02/Web-Banner-Option-1-FIFA-Social-media-scaled.jpg?resize=1170%2C650&ssl=1" className="d-block w-100" alt="..." />
    </div>
  </div>
  <button
    className="carousel-control-prev"
    type="button"
    data-bs-target="#carouselExample"
    data-bs-slide="prev"
  >
    <span className="carousel-control-prev-icon" aria-hidden="true" />
    <span className="visually-hidden">Previous</span>
  </button>
  <button
    className="carousel-control-next"
    type="button"
    data-bs-target="#carouselExample"
    data-bs-slide="next"
  >
    <span className="carousel-control-next-icon" aria-hidden="true" />
    <span className="visually-hidden">Next</span>
  </button>
</div>
 
        </div>
    );
}

export default Homepage;
