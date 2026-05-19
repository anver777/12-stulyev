import './BottomNav.css'
import {
  FaHome,
  FaBookOpen,
  FaCalendarAlt,
  FaMapMarkerAlt
} from 'react-icons/fa'

const BottomNav = () => {
  return (

    <div className="bottom-nav">

      <a href="#">
        <FaHome/>
        <span>Главная</span>
      </a>

      <a href="#menu">
        <FaBookOpen/>
        <span>Меню</span>
      </a>

      <a href="#booking">
        <FaCalendarAlt/>
        <span>Бронь</span>
      </a>

      <a href="#contacts">
        <FaMapMarkerAlt/>
        <span>Контакты</span>
      </a>

    </div>

  )
}

export default BottomNav