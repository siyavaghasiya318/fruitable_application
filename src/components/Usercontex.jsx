import { createContext, useState } from "react";

export const UserContext = createContext()

export const UserProvider = ({children}) => {

    const [form,setForm] = useState({
        name: "",
        email: "",
        password: ""
    })

    const [get, setGet] = useState([])

    const formChange = (e) => {
        const {name,value} = e.target

        setForm({
            ...form, [e.target.name]: e.target.value
        })
         console.log(form)
    }
    
    const formSubmit = (e) => {
        e.preventDefault() 

        setGet([...get,form])

        setForm({
            name: "",
        email: "",
        password: ""
        })

        console.log(get)
        
       
    }


    const [cart,setCart] = useState([])

    const addcart =  (item) =>  {
        setCart((prevcart) => {
            const exitingcart = prevcart.find((p) => p.id ===item.id)

            if(exitingcart){
                return prevcart.map((p) => p.id === item.id ? {...p, quentity: p.quentity + 1}: p )
            }
            else{
                return [...prevcart,{...item, quentity: 1 }]
            }

        })
    } 

    const formdelet = (e)=>{
        const copydata = [...get]
        copydata.splice(e,1)
        setGet(copydata)
    }
    const [open, setOpen] = useState(false)

    return(
        <UserContext.Provider value={{form,cart,addcart,formChange,formSubmit,get,formdelet,open,setOpen}}>
            {children}
        </UserContext.Provider>
    )
}