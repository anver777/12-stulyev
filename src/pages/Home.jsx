import SEO from '../components/SEO/SEO'
import Navbar from '../components/Navbar/Navbar'
import Hero from '../components/Hero/Hero'
import About from '../components/About/About'
import Menu from '../components/Menu/Menu'
import Contacts from '../components/Contacts/Contacts'
import Footer from '../components/Footer/Footer'
import Gallery from '../components/Gallery/Gallery'
import FullMenu from '../components/FullMenu/FullMenu'
import BottomNav from '../components/BottomNav/BottomNav'

const Home = () => {
  return (
    <>
      <SEO />
      <Navbar />
      <Hero />
      <About />
      <Menu />
      <Contacts />
      <Footer />
      <Gallery />
      <FullMenu />

      <BottomNav />
    </>
  )
}

export default Home