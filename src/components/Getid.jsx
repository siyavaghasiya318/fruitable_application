import React, { useContext } from 'react'
import { UserContext } from './Usercontex'
import { products } from '../assets/product'

const Getid = () => {
  const {open} = useContext(UserContext)
  return (
    <>
      {products.map ((item) => {
        return(
          <>
            {open === true ?(
              <div>
                
              </div>
            ):""}
          </>
        )
      })}
    </>
  )
}

export default Getid