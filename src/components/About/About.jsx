import './About.css'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const About = () => {

  const { ref, inView } = useInView({
    triggerOnce:true
  })

  return (

    <section
      className="about"
      id="about"
      ref={ref}
    >

      <div className="container">

        <motion.h2

          initial={{ opacity:0, y:40 }}

          animate={
            inView
            ?
            { opacity:1, y:0 }
            :
            {}
          }

          transition={{ duration:0.7 }}

        >
          О нас
        </motion.h2>

        <motion.p

          initial={{ opacity:0, y:40 }}

          animate={
            inView
            ?
            { opacity:1, y:0 }
            :
            {}
          }

          transition={{ delay:0.2, duration:0.7 }}

        >
          Кафе-хинкальная «12 Стульев» —
          место настоящей грузинской кухни,
          тёплой атмосферы и уютных вечеров.
        </motion.p>

      </div>

    </section>

  )
}

export default About