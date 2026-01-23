import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const MovieSlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: true,
  };
 const images = [
  "/img_1.png",
  "/img_2.png",
  "/img_3.png",
];

  return (
    <div className="w-full overflow-hidden">
      <Slider {...settings}>
  {images.map((img, index) => (
    <div key={index}>
      <div
        className="w-full"
        style={{
          width: "100%",
          height: "590px",        // altura fija
          backgroundImage: `url(${img})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />
    </div>
  ))}
</Slider>

    </div>
  );
};

export default MovieSlider;

