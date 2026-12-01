import {BrowserRouter, Routes, Route} from 'react-router-dom'
import About from './pages/About.jsx'
import Home from './pages/Home.jsx'
import Contact from './pages/Contact.jsx'
function App(){


  return (
    <div>

      <BrowserRouter>
      <Routes>
        <Route path='/about' element={<About/>} />
        <Route path='/' element={<Home/>} />
        <Route path='/contact' element={<Contact/>} />
      </Routes>
      </BrowserRouter>

    </div>
  )
}


export default App