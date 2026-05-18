import React, { useState } from 'react'
import Navbar from './Components/Navbar'
import { Outlet } from 'react-router-dom'
import Footer from './Components/Footer'

const MainOutlet = () => {

  const [desc, setDesc] = useState("")
  const [detail, setDetail] = useState("")
  const [price, setPrice] = useState("")
  const [money, setMoney] = useState("")
  const [img, setImg] = useState("")
  const [cartItems, setCartItems] = useState([])
  const [num, setNum] = useState(1)
  const [cart, setCart] = useState(false)
  const addToCart = (product) => {
    const existingItem = cartItems.find(
      (item) => item.name === product.name
    )

    if (existingItem) {

      const updatedCart = cartItems.map((item) =>
        item.name === product.name
          ? { ...item, quantity: num }
          : item
      )

      setCartItems(updatedCart)

    } else {

      setCartItems([
        ...cartItems,
        { ...product, quantity: Number(num) }
      ])
    }
  }

  const removeItem = (name) => {

  const updatedCart = cartItems.filter(
    (item) => item.name !== name
  )

  setCartItems(updatedCart)
}

  return (
    <div>
      <Navbar item = {cartItems.length} setCart = {setCart} />
      <Outlet context={{ desc, setDesc, detail, setDetail, price, setPrice, money, setMoney, img, setImg, addToCart, cartItems, setNum, cart, setCart, removeItem }} />
      <Footer />
    </div>
  )
}

export default MainOutlet