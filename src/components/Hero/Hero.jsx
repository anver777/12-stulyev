import './Hero.css'
import { motion } from 'framer-motion'
import { useEffect } from 'react'

const Hero = () => {

  useEffect(() => {

    const handleScroll = () => {

      const hero = document.querySelector('.hero')

      if(hero){
        hero.style.backgroundPositionY =
          window.scrollY * 0.5 + 'px'
      }

    }

    window.addEventListener(
      'scroll',
      handleScroll
    )

    return () =>
      window.removeEventListener(
        'scroll',
        handleScroll
      )

  }, [])

  return (

    <section className="hero">

      <div className="overlay"></div>

      <div className="container hero-content">

        <motion.span
          initial={{opacity:0,y:30}}
          animate={{opacity:1,y:0}}
          transition={{duration:0.6}}
        >
          Кафе-Хинкальная
        </motion.span>

        <motion.h1
          initial={{opacity:0,y:30}}
          animate={{opacity:1,y:0}}
          transition={{
            delay:0.2,
            duration:0.6
          }}
        >
          12 СТУЛЬЕВ
        </motion.h1>

        <motion.p
          initial={{opacity:0,y:30}}
          animate={{opacity:1,y:0}}
          transition={{
            delay:0.4,
            duration:0.6
          }}
        >
          Настоящая грузинская кухня,
          уютная атмосфера и лучшие блюда
          в городе Шатура
        </motion.p>

        <motion.a
          href="tel:+79670211100"
          initial={{opacity:0,y:30}}
          animate={{opacity:1,y:0}}
          transition={{
            delay:0.6,
            duration:0.6
          }}
        >
          Забронировать столик
        </motion.a>

      </div>

    </section>

  )
}

export default Hero