import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, A11y, Autoplay } from 'swiper/modules';

// Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const products = [
  {
    id: 1,
    name: 'Stylish Skirt',
    price: '₹1,299',
    discount: '₹1,899',
    image: 'https://downtown.nop-station.com/images/thumbs/0003218_wynn-loafer_700.webp',
  },
  {
    id: 2,
    name: 'Casual Dress',
    price: '₹1,999',
    discount: '₹1,899',
    image: 'https://downtown.nop-station.com/images/thumbs/0003188_scout-jacket_700.webp',
  },
  {
    id: 3,
    name: 'Floral Summer Dress',
    price: '₹2,299',
    discount: '₹1,899',
    image: 'https://downtown.nop-station.com/images/thumbs/0003378_anessa-31-wide-leg-jean_700.webp',
  },
  {
    id: 4,
    name: 'Denim Jacket',
    price: '₹2,799',
    discount: '₹1,899',
    image: 'https://downtown.nop-station.com/images/thumbs/0003440_dani-short_700.webp',
  },
];

const Deal_of_the_days = () => {
  const [time, setTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 29,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => {
        let { days, hours, minutes, seconds } = prev;

        if (seconds > 0) seconds--;
        else {
          seconds = 59;
          if (minutes > 0) minutes--;
          else {
            minutes = 59;
            if (hours > 0) hours--;
            else {
              hours = 23;
              if (days > 0) days--;
            }
          }
        }

        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className='deal_days'>
      <div className="container pb_40">
        {/* Heading + Countdown */}
        <div className="deal-header">
          <h2 className="mainheading">
            <strong>Deal of the Days</strong>
          </h2>

          <div className="countdown">
            <span>{time.days}D</span>
            <span>{time.hours.toString().padStart(2, '0')}H</span>
            <span>{time.minutes.toString().padStart(2, '0')}M</span>
            <span>{time.seconds.toString().padStart(2, '0')}S</span>
          </div>
        </div>

        {/* Product Swiper */}
        <Swiper
          modules={[Navigation, Pagination, A11y, Autoplay]}
          spaceBetween={24}
          slidesPerView={5}
          navigation
          loop
          autoplay={{ delay: 3000 }}
          breakpoints={{
            320: { slidesPerView: 1.3 },
            576: { slidesPerView: 2.2 },
            768: { slidesPerView: 3.2 },
            1024: { slidesPerView: 4.2 },
            1280: { slidesPerView: 5.5 },
          }}
          className="Featured_products"
        >
          {products.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="product-card">
                <img src={item.image} alt={item.name} className="slider-img" />
                <div className="product-info">
                  <h4>{item.name}</h4>
                  <span className="product-price">{item.price}</span>
                  <span className="product-discount">{item.discount}</span>
                  <button className="add-cart-btn">Add to Cart</button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Deal_of_the_days;
