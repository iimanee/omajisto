import React from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import { Outlet } from 'react-router-dom'
import MyCart from './components/MyCart.jsx'
const layout = () => {
return (
    <div>
        <main>
            <Header />
            <Outlet />
            <Footer />
        </main>
    <MyCart />
    </div>
    )
}

export default layout
