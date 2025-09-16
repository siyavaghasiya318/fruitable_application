import React, { useContext } from 'react'
import { UserContext } from './Usercontex'

const Contact = () => {
    const {form,formChange,formSubmit,get,formdelet} = useContext(UserContext)
  return (
    <div className='mx-20 justify-center mt-20'>
        <form action="" onSubmit={formSubmit}>
            
                Name: <input onChange={formChange} name='name' value={form.name} className='border px-3 py-1 ms-7' type="text" /><br />
                email: <input onChange={formChange} name='email' value={form.email} className='border px-3 py-1 my-10 ms-8' type="text" /><br />
                password: <input onChange={formChange} name='password' value={form.password} className='border px-3 py-1' type="text" /><br />
                <button type='submit ' className='bg-gray-200 px-10 py-2 mt-10  mx-20 '>Submit</button>
            
        </form>

        <hr className='mt-5 text-gray-300' />
        <div className=' px-20 py-5 mt-5'>
            {get.map((item,i)=>{
                return(
                    <>
                        <div className='border border-gray-400 w-1/2 text-center mt-5 '>
                            <div className='border  border-gray-400 mx-15 mt-5'>{item.name}</div>
                            <div className='border  border-gray-400 mx-15 my-5'>{item.email}</div>
                            <div className='border  border-gray-400 mx-15'>{item.password}</div>
                            <button onClick={()=> formdelet(i)} className='bg-red-400 mb-5 px-5 py-1 mt-6'>Delete</button>
                        </div>
                    </>
                )
            })}
        </div>
    </div>
  )
}

export default Contact