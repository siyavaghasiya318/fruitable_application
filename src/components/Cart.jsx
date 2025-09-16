import React, { useContext } from 'react'
import { UserContext } from './Usercontex'

const Cart = () => {

    const {cart} = useContext(UserContext)
  return (
    <>
        <div >
            {cart.length === 0 ? (
                <div>No need in Cart</div>
            )
            :(
                cart.map ((item) => {
                    return(

                    <>
                        <div className='border w-1/2 flex mx-10 mt-5'>
                            <div className='w-[100px]'><img className='w-full h-full' src={item.img} alt="" /></div>
                            <div className='ms-10 text-sm mt-2'>
                                <div>{item.name}</div>
                                <div>{item.price} $</div>
                                <div>Qty: {item.quentity}</div>
                            </div>
                            <div className=' ms-20 mt-5'>{item.price * item.quentity}</div>

                            <div></div>
                        </div>
                    </>

                    )
                    
                }) 
            ) 
            
            }
        </div>
    </>
  )
}

export default Cart