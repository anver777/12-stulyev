import './Navbar.css'

import { FaPhoneAlt } from 'react-icons/fa'
import { HiMenuAlt3 } from 'react-icons/hi'

import { useState } from 'react'

import MobileMenu from '../MobileMenu/MobileMenu'

const Navbar = () => {

  const [isOpen, setIsOpen] = useState(false)

  return (
    <>

      <header className="navbar">

        <div className="container navbar-container">

          <h2 className="logo-text">
            12 СТУЛЬЕВ
          </h2>

          <nav>
            <a href="#">Главная</a>
            <a href="#about">О нас</a>
            <a href="#menu">Меню</a>
            <a href="#contacts">Контакты</a>
          </nav>

          <div className="navbar-right">

            <a href="tel:+79670211100" className="call-btn">
              <FaPhoneAlt />
              Позвонить
            </a>

            <button
              className="burger"
              onClick={() => setIsOpen(!isOpen)}
            >
              <HiMenuAlt3 />
            </button>

          </div>

        </div>

      </header>

      <MobileMenu isOpen={isOpen}/>

    </>
  )
}

export default Navbar