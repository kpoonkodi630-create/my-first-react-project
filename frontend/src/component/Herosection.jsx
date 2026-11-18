import React from 'react'

export default function Herosection() {
  return (
    <div>
      <div id="carouselExample" className="carousel slide">
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src="front.jpg.jpeg" className="d-block w-100" alt="School"></img>
    </div>
    <div className="carousel-item">
      <img src="play.jpeg" className="d-block w-100" alt="Childrens"></img>
    </div>
    <div className="carousel-item">
      <img src="kids.jpg" className="d-block w-100" alt="Education"></img>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
    </div>
  )
}
