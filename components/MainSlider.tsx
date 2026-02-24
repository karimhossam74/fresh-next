'use client'

import Image from "next/image";
import React from "react";
import Slider from "react-slick";

export default function MainSlider() {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows:false,
    autoplay:true,
    autoplaySpeed:3000,
  };
  return (
    <Slider {...settings}>
      <div >
        <Image className="w-full h-[400px] object-cover " src={'/slider1.jpg'} alt="Slider 1" width={500} height={300} />
      </div>
      <div>
        <Image className="w-full h-[400px] object-cover " src={'/slider2.jpg'} alt="Slider 1" width={500} height={300} />
      
      </div>
      
      
      
      
    </Slider>
  );
}

