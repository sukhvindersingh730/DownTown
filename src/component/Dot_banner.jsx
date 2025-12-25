import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, A11y, Autoplay } from 'swiper/modules';

// Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Dot_banner = () => {
  return (
    <Swiper
      modules={[Navigation, Pagination, A11y, Autoplay]}
      spaceBetween={30}
      slidesPerView={1}
      navigation
      loop={true}
      speed={600}
      autoplay={{
        delay: 3000,
        disableOnInteraction: false,
      }}
      pagination={{
        clickable: true,
      }}
      className="dot-slider"
    >
      {/* Slide 1 */}
      <SwiperSlide>
        <div className="slide-inner">
          <img
            src="https://downtown.nop-station.com/images/thumbs/0003371_456456445.webp"
            alt="Slide 1"
            className="slider-img"
          />

          <span className="dot dot-1"></span>
          <span className="dot dot-2"></span>
        </div>
      </SwiperSlide>

      {/* Slide 2 */}
      <SwiperSlide>
        <div className="slide-inner">
          <img
            src="https://downtown.nop-station.com/images/thumbs/0003374_456456447.webp"
            alt="Slide 2"
            className="slider-img"
          />

          <span className="dot dot-3"></span>
          <span className="dot dot-2"></span>
        </div>
      </SwiperSlide>
    </Swiper>
  );
};

export default Dot_banner;
