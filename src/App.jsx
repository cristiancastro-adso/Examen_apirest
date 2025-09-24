import './App.css'
import {BrowserRouter, Routes, Route} from "react-router-dom"
import EnemigoGet from './Enemigoget'
import CrearEnemigo from './CrearEnemigo'
import Menu from './Menu'
import NivelGet from './NivelGet'
import CrearNivel from './CrearNivel'
import NivEnGet from './NivEnGet'
import Home from './Home'
import CrearNivEn from './CrearNivEn'

function App() {

  return (
  <div>
    <BrowserRouter>
    <Menu/>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/enemigo' element={<EnemigoGet/>}></Route>
        <Route path='/crearenemigo' element={<CrearEnemigo/>}></Route>
        <Route path='/nivel' element={<NivelGet/>}></Route>
        <Route path='/crearnivel' element={<CrearNivel/>}></Route>
        <Route path='/nenemigo' element={<NivEnGet/>}></Route>
        <Route path='/cne' element={<CrearNivEn/>}></Route>
      </Routes>
    </BrowserRouter>
  </div>
  )
}

export default App
