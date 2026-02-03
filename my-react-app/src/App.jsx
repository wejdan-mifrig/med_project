import { useState } from 'react'
import Footer from './componant/footer.jsx'
import Nav from './componant/nav.jsx'
import {BrowserRouter as Router, Routes, Route} from "react-router-dom"
import './App.css'
import Main1 from './componant/main1.jsx'
import Notes from './componant/main2.jsx'


function App() {


  return (
    <>
 <Router>

  <Nav />

  <Routes>
    <Route path="/" Component={Main1} />
     <Route path="/add" Component={Notes} />
 
  </Routes>

  <Footer />
</Router>


    </>
  )
}

export default App
