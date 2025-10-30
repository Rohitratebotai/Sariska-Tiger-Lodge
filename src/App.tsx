import './index.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/home/Home'
import Navbar from './components/CommonComponents/navbar/Navbar'
import Footer from './components/CommonComponents/footer/Footer'
import TheLodge from './pages/TheLodge/TheLodge'
import ScrollToTop from './components/ScrollTop'
import BackToTopButton from './components/BackToTopButton'
import Accommodation from './pages/accomodation/Accommodation'
import Offers from './pages/offers/Offers'
import Experiences from './pages/experiences/Experiences'
import Dining from './pages/dining/Dining'
import Attractions from './pages/attractions/Attractions'
import Gallery from './pages/gallery/Gallery'
import ContactUs from './pages/contactus/ContactUs'

function App() {

  return (
    <>
      <div>
        <BrowserRouter>
          <ScrollToTop />
          {/* Your page layout */}
          <BackToTopButton />
          <Navbar />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/the_lodge' element={<TheLodge />} />
            <Route path='/accommodation' element={<Accommodation />} />
            <Route path='/offers' element={<Offers />} />
            <Route path='/experiences' element={<Experiences />} />
            <Route path='/dining' element={<Dining />} />
            <Route path='/attractions' element={<Attractions/>} />
            <Route path='/gallery' element={<Gallery/>} />
            <Route path='/contact_us' element={<ContactUs/>} />
          </Routes>
          <Footer />
        </BrowserRouter>
      </div>
    </>
  )
}

export default App
