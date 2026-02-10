"use client"
import styles from "./Slider.module.css"

import { Swiper, SwiperSlide } from 'swiper/react'

import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

import { EffectFade, Navigation, Autoplay } from 'swiper/modules'

import Writer from "../writer/Writer"

function Slider() {
  const imgs = []

  for (let index = 1; index < 24; index++) {
    imgs.push(`/fotos-slider/foto-${index}.jpg`)
  }

  return (
    <section className={styles.slider}>
      <Swiper
        spaceBetween={30}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false
        }}
        loop={true}
        effect="fade"
        navigation={true}
        modules={[EffectFade, Navigation, Autoplay]}
        className="mySwiper"
      >
        {imgs.map((img, index) => (
          <SwiperSlide key={index}>
            <img src={img} alt={`Slide ${index + 1}`} />
          </SwiperSlide>
        ))}
      </Swiper>
      <Writer/>
    </section>
  )
}

export default Slider
