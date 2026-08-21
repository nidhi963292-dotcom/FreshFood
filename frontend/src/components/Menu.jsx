import React from 'react'
import {data} from '../restApi.json'
import { useCart } from '../context/CartContext'
import toast from 'react-hot-toast'

const Menu = () => {
  const { addToCart } = useCart();

  const handleAddToCart = (dish) => {
    addToCart(dish);
    toast.success(`${dish.title} added to cart!`);
  };

  return (
    <>
      <section className='menu' id='menu'>
        <div className="container">
            <div className="heading_section">
                <h1 className="heading"> DISHES</h1>
                <p>"Explore the best of what we offer. These are the fan favorites—dishes crafted with passion and precision that have earned their place as our most requested meals."</p>
            </div>
            <div className="dishes_container">
                {
                    data[0].dishes.map(element => (
                        <div className="card" key={element.id}>
                                <img src={element.image} alt={element.title} />
                                <h3>{element.title}</h3>
                                <p className="price">${element.price.toFixed(2)}</p>
                                <button className="addToCartBtn" onClick={() => handleAddToCart(element)}>ADD TO CART</button>
                        </div>
                    ))
                }   
            </div>
        </div>
      </section>
    </>
  )
}

export default Menu