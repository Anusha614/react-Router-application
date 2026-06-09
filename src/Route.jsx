import React from 'react'
import { Header, Footer, Home } from './components/index.jsx'
import { Outlet } from 'react-router-dom'

function Route (){
    return(
        <>
        <Header/>
        <Outlet/>
        <Footer/>
        </>
    )
}

export default Route;