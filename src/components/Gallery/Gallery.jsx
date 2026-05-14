import './Gallery.css'

import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'

import food1 from '../../assets/images/menu/khachapuri.jpg'
import food2 from '../../assets/images/menu/khachapuri.jpg'
import food3 from '../../assets/images/menu/khachapuri.jpg'

const Gallery = () => {

  return (

    <section className="gallery">

      <div className="container">

        <h2>
          Галерея блюд
        </h2>

        <Swiper
          spaceBetween={30}
          slidesPerView={1.2}
          breakpoints={{
            768:{
              slidesPerView:3
            }
          }}
        >

          <SwiperSlide>
            <img src={food1} alt="" />
          </SwiperSlide>

          <SwiperSlide>
            <img src={food2} alt="" />
          </SwiperSlide>

          <SwiperSlide>
            <img src={food3} alt="" />
          </SwiperSlide>

        </Swiper>

      </div>

    </section>

  )
}

export default Gallery