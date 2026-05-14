import './Menu.css'

const Menu = () => {
  return (
    <section className="menu" id="menu">

      <div className="container">

        <h2>Наше меню</h2>

        <div className="menu-grid">

          <div className="menu-card">
            <img
              src="https://images.unsplash.com/photo-1625944525533-473f1b3d54b3?q=80&w=1200"
              alt="Хинкали"
            />
            <h3>Хинкали</h3>
          </div>

          <div className="menu-card">
            <img
              src="https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=1200"
              alt="Хачапури"
            />
            <h3>Хачапури</h3>
          </div>

          <div className="menu-card">
            <img
              src="https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=80&w=1200"
              alt="Мангал"
            />
            <h3>Мангал</h3>
          </div>

          <div className="menu-card">
            <img
              src="https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1200"
              alt="Лимонады"
            />
            <h3>Грузинские лимонады</h3>
          </div>

        </div>

      </div>

    </section>
  )
}

export default Menu