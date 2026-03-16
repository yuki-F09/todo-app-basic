//import { useState } from 'react'

import './App.css'


import {Layout} from "./components/organisms/Layout"
import { Router } from "./rotuer/Router"

import { BrowserRouter} from 'react-router-dom';


function App() {

  return (
    <>
    <BrowserRouter >
      <Layout/>
      <div className="main pt-16">
        <Router/>            
      </div>
    </BrowserRouter>

    </>
  )
}

export default App
