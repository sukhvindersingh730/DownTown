import React from 'react';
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
    image: 'https://downtown.nop-station.com/images/thumbs/0003218_wynn-loafer_700.webp',
    discount: '₹1,899',
      off:"20%",
  
  },
  {
    id: 2,
    name: 'Casual Dress',
    price: '₹1,999',
    image: 'https://downtown.nop-station.com/images/thumbs/0003188_scout-jacket_700.webp',
     discount: '₹1,899',
       off:"20%",

  },
  {
    id: 3,
    name: 'Floral Summer Dress',
    price: '₹2,299',
    image: 'https://downtown.nop-station.com/images/thumbs/0003378_anessa-31-wide-leg-jean_700.webp',
     discount: '₹1,899',
       off:"20%",

  },
  {
    id: 4,
    name: 'Denim Jacket',
    price: '₹2,799',
    image: 'https://downtown.nop-station.com/images/thumbs/0003440_dani-short_700.webp',
     discount: '₹1,899',
     off:"20%",
 
  },
  {
    id: 5,
    name: 'Denim Jacket',
    price: '₹2,799',
    image: 'https://downtown.nop-station.com/images/thumbs/0003403_alexis-cargo-barrel-leg-jean_700.webp',

  },
  {
    id: 6,
    name: 'Denim Jacket',
    price: '₹2,799',
    image: 'https://downtown.nop-station.com/images/thumbs/0003176_icon-capsule-wallen-jacket_700.webp',

  },
  {
    id: 7,
    name: 'Denim Jacket',
    price: '₹2,799',
    image: 'https://downtown.nop-station.com/images/thumbs/0003205_exclusive-holzer-boot_700.webp',

  },
];

const Featured_products = () => {
  return (
    <section>
      <div className="container pt_40 pb_40 ">
        <h2 className="mainheading">
          <strong>Featured products</strong>
        </h2>

        <div className="pt_20">
          <Swiper
            modules={[Navigation, Pagination, A11y, Autoplay]}
            spaceBetween={24}
            slidesPerView={5}
            speed={800} // transition time
            navigation
            pagination={{ clickable: true }}
            loop
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: false,
            }}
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
                    <h4 className="product-name">{item.name}</h4>
                    <span className="product-price">{item.price}</span>
                     <span className="product-discount">{item.discount}</span>
                     <span className='off'>{item.off}</span>
                    <button className="add-cart-btn">Add to Cart</button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Featured_products;
