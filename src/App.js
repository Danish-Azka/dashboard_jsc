import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Main from './components/Main'
import Gallery from './components/pages/Gallery'
import Pengurus from './components/pages/Pengurus'
import Prestasi from './components/pages/Prestasi'
import Carousel from './components/pages/Carousel'
import Blog from './components/pages/Blog'
import Login from './components/pages/Login'
import RegisterAdmin from './components/pages/RegisterAdmin'
const App = () => {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Login/>}/>
        <Route path='/reg' element={<RegisterAdmin/>}/>
        <Route path='/main' element={<Main/>}/>
        <Route path='/carousel' element={<Carousel/>}/>
        <Route path='/blog' element={<Blog/>}/>
        <Route path='/gallery' element={<Gallery/>}/>
        <Route path='/pengurus' element={<Pengurus/>}/>
        <Route path='/achievement' element={<Prestasi/>}/>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App