import React, { useState } from 'react'

const Count = () => {

    const [count,setCount] = useState(0)

    const incre = () =>{
        setCount(count+1)
    }

    const decre = () => {
        if(count>0){
            setCount(count-1)
        }
    }

  return (
    <div className='text-center'>
        <div>
        <div className='mt-10'>Count</div>


    <div className='fles justify-center mt-20'>
        <button onClick={incre} className='bg-pink-50 px-5 py-1'>+</button>
        <button className='bg-pink-50 px-5 py-1 mx-5'>{count}</button>
        <button onClick={decre} className='bg-pink-50 px-5 py-1'>-</button>
    </div>


    </div>
    </div>
  )
}

export default Count