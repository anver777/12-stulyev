import './MobileMenu.css'

const MobileMenu = ({ isOpen }) => {
  return (
    <div className={`mobile-menu ${isOpen ? 'active' : ''}`}>

      <a href="#">Главная</a>
      <a href="#about">О нас</a>
      <a href="#menu">Меню</a>
      <a href="#contacts">Контакты</a>

      <a
        href="tel:+79670211100"
        className="mobile-call"
      >
        Позвонить
      </a>

    </div>
  )
}

export default MobileMenu