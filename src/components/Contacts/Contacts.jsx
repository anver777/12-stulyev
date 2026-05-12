import './Contacts.css'

const Contacts = () => {

  return (

    <section
      className="contacts"
      id="contacts"
    >

      <div className="container">

        <h2>
          Контакты
        </h2>

        <div className="contacts-wrapper">

          <div className="contacts-box">

            <p>
              12 Стульев — Кафе-Хинкальная
            </p>

            <p>
              г. Шатура, ул. Советская, 33/1
            </p>

            <a href="tel:+79670211100">
              +7 (967) 021-11-00
            </a>

          </div>

          <div className="map-box">

            <iframe
              src="https://yandex.ru/map-widget/v1/?um=constructor%3Aexample"
              width="100%"
              height="450"
              frameBorder="0"
            ></iframe>

            <div className="map-box">

            <iframe
              src="https://widgets.2gis.com/widget"
              width="100%"
              height="450"
              frameBorder="0"
            ></iframe>

          </div>

          </div>

        </div>

      </div>

    </section>

  )
}

export default Contacts