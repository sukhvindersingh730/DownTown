import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Scrollbar, A11y, Autoplay } from 'swiper/modules';

// Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

const products = [
  {
    id: 1,
    name: 'Stylish Skirt',
    price: '₹1,299',
    image: 'https://downtown.nop-station.com/images/thumbs/0003366_clothings_460.webp',
    label: 'Jackets', slug: 'jackets', link: '/outerwear/jackets',
  },
  {
    id: 2,
    name: 'Casual Dress',
    price: '₹1,999',
    image: 'https://downtown.nop-station.com/images/thumbs/0003368_shirts-knits_460.webp',
    label: 'Jackets', slug: 'jackets', link: '/outerwear/jackets',
  },
  {
    id: 3,
    name: 'Floral Summer Dress',
    price: '₹2,299',
    image: 'https://downtown.nop-station.com/images/thumbs/0003369_bottoms_460.webp',
    label: 'Jackets', slug: 'jackets', link: '/outerwear/jackets',
  },
  {
    id: 4,
    name: 'Denim Jacket',
    price: '₹2,799',
    image: 'https://downtown.nop-station.com/images/thumbs/0003370_clothing_460.webp',
    label: 'Jackets', slug: 'jackets', link: '/outerwear/jackets',
  },
  
];
const Shop_by_category = () => {
  return (
    <section>
      <div className="container pt_40">
        <h2 className='mainheading'><strong>Shop by category</strong></h2>
<div className='pt_20'>
        <Swiper
          modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay]}
          spaceBetween={30}
          slidesPerView={4}
          navigation
          pagination={{ clickable: true }}
          scrollbar={{ draggable: true, hide: false }}
          loop
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          className="Shop_by_category"
        >
          {products.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="product-card">
                <img
                  src={item.image}
                  alt={item.name}
                  className="slider-img"
                />
                <div className="product-info">
                  <h4 className="product-name">{item.name}</h4>
                  <p className="product-label">{item.label}</p>
                    <span className="product-price">{item.price}</span>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        </div>
      </div>
    </section>
  )
}

export default Shop_by_category;
