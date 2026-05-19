import Home from './pages/Home'
import Loader from './components/Loader/Loader'

import { useEffect, useState } from 'react'

function App() {

  const [loading, setLoading] = useState(true)

  useEffect(() => {

    setTimeout(() => {
      setLoading(false)
    }, 2500)

  }, [])

  return (

    <>

      {
        loading
        ?
        <Loader />
        :
        <Home />
      }

      {/* <div className="mobile-sticky-call">

        <a href="tel:+79670211100">
          Забронировать столик
        </a>

      </div> */}

    </>

  )
}

export default App