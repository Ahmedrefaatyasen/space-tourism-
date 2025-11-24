

import './App.css'
import Nav from './components/nav'
import Home from './components/home'
import {  Route, Routes, useLocation } from 'react-router-dom'
import Destination from './components/destination'
import { useEffect, useState } from 'react'
import Crew from './components/crew'
import Technology from './components/technology'
function App() {

  const location=useLocation()
  const [imgUlr,setImgUrl]=useState('');
  useEffect(()=>{
    if(location.pathname==="/" && window.innerWidth>=1100){
    const imgUrlGen=()=>  setImgUrl('/assets/home/background-home-desktop.jpg')
    imgUrlGen();
    }else if(location.pathname==="/" && window.innerWidth<1100 && window.innerWidth>=768){
      const imgUrlGen=()=>  setImgUrl('/assets/home/background-home-tablet.jpg')
      imgUrlGen();
    }else if(location.pathname==="/" && window.innerWidth<768){
      const imgUrlGen=()=>  setImgUrl('/assets/home/background-home-mobile.jpg')
      imgUrlGen();
    }
    else if(location.pathname==="/destination" && window.innerWidth>=1100){
      const imgUrlGen=()=>  setImgUrl('/assets/destination/background-destination-desktop.jpg')
      imgUrlGen();
      }else if(location.pathname==="/destination" && window.innerWidth<1100 && window.innerWidth>=768){
        const imgUrlGen=()=>  setImgUrl('/assets/destination/background-destination-tablet.jpg')
        imgUrlGen();
      }else if(location.pathname==="/destination" && window.innerWidth<768){
        const imgUrlGen=()=>  setImgUrl('/assets/destination/background-destination-mobile.jpg')
        imgUrlGen();
    }else if(location.pathname==="/crew" && window.innerWidth>=1100){
      const imgUrlGen=()=>  setImgUrl('/assets/crew/background-crew-desktop.jpg')
      imgUrlGen();
      }else if(location.pathname==="/crew" && window.innerWidth<1100 && window.innerWidth>=768){
        const imgUrlGen=()=>  setImgUrl('/assets/crew/background-crew-tablet.jpg')
        imgUrlGen();
      }else if(location.pathname==="/crew" && window.innerWidth<768){
        const imgUrlGen=()=>  setImgUrl('/assets/crew/background-crew-mobile.jpg')
        imgUrlGen();
    }else if(location.pathname==="/technology" && window.innerWidth>=1100){
      const imgUrlGen=()=>  setImgUrl('/assets/technology/background-technology-desktop.jpg')
      imgUrlGen();
      }else if(location.pathname==="/technology" && window.innerWidth<1100 && window.innerWidth>=768){
        const imgUrlGen=()=>  setImgUrl('/assets/technology/background-technology-tablet.jpg')
        imgUrlGen();
      }else if(location.pathname==="/technology" && window.innerWidth<768){
        const imgUrlGen=()=>  setImgUrl('/assets/technology/background-technology-mobile.jpg')
        imgUrlGen();
    }
  },[location.pathname])
  

  return (

    <div  style={{backgroundImage:`url(${imgUlr})`,height:'100%'}}>
   
    
    <Nav />
    <Routes  >
   
    
      <Route path='/' element={<Home/>}/>
      <Route path='/destination' element={<Destination/>}/>
      <Route path='/crew' element={<Crew/>}/>
      <Route path='/technolgy' element={<Technology/>}/>
    
     
     </Routes>
     </div>
     
  )
}

export default App
