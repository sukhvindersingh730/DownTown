import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Scrollbar, A11y, Autoplay } from 'swiper/modules';

// Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

const HomeSlider = () => {
  return (
    <Swiper
      modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay]}
      spaceBetween={30}
      slidesPerView={1}
      navigation
      pagination={{ clickable: true }}
   scrollbar={{
  draggable: true,
  hide: false,
}}

      loop={true}
      autoplay={{
        delay: 3000, // 3 seconds
        disableOnInteraction: false,
      }}
      className="home-slider"
    >
      <SwiperSlide>
        <img
          src="https://downtown.nop-station.com/images/thumbs/0003351_Skirts.webp"
          alt="Slide 1"
          className="slider-img"
        />
      </SwiperSlide>

      <SwiperSlide>
        <img
          src="https://downtown.nop-station.com/images/thumbs/0003353_68464.webp"
          alt="Slide 2"
          className="slider-img"
        />
      </SwiperSlide>
    </Swiper>
  );
};

export default HomeSlider;
