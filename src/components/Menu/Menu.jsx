import './Menu.css'

import khinkali from '../../assets/images/menu/khinkali.jpg'
import khachapuri from '../../assets/images/menu/khachapuri.jpg'
import bbq from '../../assets/images/menu/bbq.jpg'
import lemonade from '../../assets/images/menu/lemonade.jpg'


const Menu = () => {
  return (
    <section className="menu" id="menu">

      <div className="container">

        <h2>Наше меню</h2>

        <div className="menu-grid">

          <div className="menu-card">
            <img src={khinkali} alt="" />
            <h3>Хинкали</h3>
          </div>

          <div className="menu-card">
            <img src={khachapuri} alt="" />
            <h3>Хачапури</h3>
          </div>

          <div className="menu-card">
            <img src={bbq} alt="" />
            <h3>Мангал</h3>
          </div>

         <div className="menu-card">
            <img src={lemonade} alt="" />
            <h3>Грузинские лимонады</h3>
          </div>

        </div>

      </div>

    </section>
  )
}

export default Menu