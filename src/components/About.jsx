import React, { useContext } from 'react'
import { products } from '../assets/product'
import { UserContext } from './Usercontex'
import { Link } from 'react-router-dom'

export const About = () => {

    const {addcart} = useContext(UserContext)
  return (
    <>
        <div className='grid grid-cols-4 mt-20 gap-5 px-10 '>
            {products.map ((item) => {
                return(
                    <>
                        
                            <div className='border text-center pb-5'>
                            <Link to={`/getid/${item.id}    `}><div className='w-[250px] '><img className='w-full h-full' src={item.img} alt="" /></div></Link>
                            <div>{item.name}</div>
                            <div>{item.price} $</div>
                            <button onClick={() => addcart(item)} className='bg-gray-100 px-5 py-2 mt-3'>Add to cart</button>
                        </div>
                       
                    </>
                )
            })}
        </div>
    </>
  )
}
