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
import ActualizarEnemigo from './ActualizarEnemigo'
import ActualizarNivel from './ActualizarNivel'
import ActualizarNivEn from './ActualizarNiven'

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
        <Route path='/enemigo/:iden' element={<ActualizarEnemigo/>}></Route>
        <Route path='/nivel/:idnivel' element={<ActualizarNivel/>}></Route>
        <Route path='/nenemigo/:idniven' element={<ActualizarNivEn/>}></Route>

      </Routes>
    </BrowserRouter>
  </div>
  )
}

export default App
