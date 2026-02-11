import { FaRegCopy } from "react-icons/fa";
import { useRef,useState, useEffect} from 'react'
import React from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; 
import { Bounce } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';


const Manager = () => {

    const ref = useRef();
    const passwordRef = useRef();

    const [form, setform] = useState({site : "" , username : "" , password: ""})
    const [passwordArray, setpasswordArray] = useState([])

    const getPass = async () => {
      let req = await fetch("http://localhost:3000/")
      let password = await req.json()
      console.log(password)
            setpasswordArray(password)
    }
    

   useEffect(() => {
     getPass()
        
        
   }, [])

   const copyText = (text) => {
    toast('Copy to clipboard', {
position: "top-center",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "light",
transition: Bounce,
});
    navigator.clipboard.writeText(text);
   }

    const showPassword = () => {
      passwordRef.current.type = "text";
        if(ref.current.src.includes("icons/hidden.png")){
            ref.current.src = "icons/eye.png"
            passwordRef.current.type = "text"
        }
        else{
            ref.current.src = "icons/hidden.png"
            passwordRef.current.type = "password"
        }
    }

    const savePassword = async ()=>{
      if(form.site.length > 3 && form.username.length >3 && form.password.length >3){

        await fetch("http://localhost:3000/" , {method : "DELETE" , headers : {"Content-Type" : "application/json"} , body: JSON.stringify({id : form.id})})

        setpasswordArray([...passwordArray , {...form, id: uuidv4()}])

        await fetch("http://localhost:3000/" , {method : "POST" , headers : {"Content-Type" : "application/json"} , body: JSON.stringify({...form, id: uuidv4()})})
        // localStorage.setItem("password" , JSON.stringify([...passwordArray , {...form, id: uuidv4()}]))
        // console.log([...passwordArray , form]);
        setform({site : "" , username: "" , password : ""})
        toast('Password Saved!', {
position: "top-center",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "dark",
transition: Bounce,
});
    }
    else{
      toast('Error: Password not Saved!', {
position: "top-center",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "dark",
transition: Bounce,
});
    }
  }


    const deletePassword = async (id)=>{
      console.log("Deleting password with id:" , id)
      let c = confirm("Are you sure you want to delete this password?");
      if(c){
        setpasswordArray(passwordArray.filter(item => item.id !== id))
        // localStorage.setItem("password" , JSON.stringify(passwordArray.filter(item => item.id !== id)))
                let res  = await fetch("http://localhost:3000/" , {method : "DELETE" , headers : {"Content-Type" : "application/json"} , body: JSON.stringify({id})})

    }
    toast('Password Deleted', {
position: "top-center",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "dark",
transition: Bounce,
});
  }

    const editPassword = (id)=>{
      console.log("Editing password with id:" , id)
      setform({...passwordArray.filter(i => i.id === id)[0], id:id})
      setpasswordArray(passwordArray.filter(item => item.id !== id))
       
    }

    const handleChange = (e) =>{
        setform({...form, [e.target.name]: e.target.value})
    }


    
  return (
   <>
   <ToastContainer
position="top-center"
autoClose={5000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="light"
transition={Bounce}
/>
   <div className="absolute top-0 z-[-2] h-screen w-screen bg-green-50 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>

<div className="p-2 md:p-0 md:mycontainer min-h-[83.54vh]">

    <h1 className='text-2xl text font-bold text-center'><span className='text-green-600'>&lt;</span>
            Pass
            <span className='text-green-600'>OP/&gt;</span></h1>
    <p className='text-green-900 text-center text-lg'>Your Own Password Manager</p>
   <div className="flex flex-col p-4 text-black gap-8 items-center">
    <input value={form.site} onChange={handleChange} placeholder='Enter website URL' className='rounded-full text-black border border-green-500 w-full p-4 py-1 pr-24 focus:outline-none' type="text" name='site' id='site' />
    <div className='flex w-full justify-between gap-8'>
       <input value={form.username} onChange={handleChange} placeholder='Enter Username' className='rounded-full text-black border border-green-500 w-full p-4 py-1 pr-24 focus:outline-none' type="text" name='username' id='username' />
      <div className="relative w-full">
  <input ref={passwordRef} value={form.password} onChange={handleChange} placeholder="Enter Password"
className="rounded-full text-black border border-green-500 w-full px-4 py-1 pr-24 focus:outline-none" type="password" name='password' id='password'/>

  <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1 cursor-pointer text-black">
    <span className="text-sm font-medium" onClick={showPassword}>
        <img ref={ref} width={20} src="icons/eye.png" alt="eye" />
    </span>
  </div>
</div>

        
    </div>
    <button onClick={savePassword} className="flex justify-center items-center gap-2 text-black px-4 py-2 rounded-full bg-green-400 border border-green-900 hover:bg-green-300 transition w-fit">
  
  <lord-icon
  src="https://cdn.lordicon.com/vjgknpfx.json"
  trigger="hover"
  colors="primary:#000000"
  style={{
    width: "22px",
    height: "22px",
    transform: "scale(1.25)"
  }}
/>



  <span>Save</span>

</button>

    </div>
    <div className="passwords">
        <h2 className='font-bold text-2xl py-2'>Yours Passwords</h2>
        {passwordArray.length === 0 && (<div>No Password to show</div>)}
        {passwordArray.length !==0 && (<table className="table-auto w-full rounded-md overflow-hidden mb-20">
  <thead className='bg-green-800 text-white'>
    <tr>
      <th className='py-1'>Site</th>
      <th className='py-1'>Username</th>
      <th className='py-1'>Password</th>
      <th className='py-1'>Actions</th>
    </tr>
  </thead>
  <tbody className='bg-green-100'>
    {passwordArray.map((item,index)=>{
    return <tr key={index}>
      <td className=' py-1 border border-white text-center w-32'>
  <a href={item.site} target='_blank'>{item.site}</a>
  <FaRegCopy 
    className="inline ml-2 cursor-pointer text-green-700 hover:text-green-900"
    onClick={() => copyText(item.site)}
  />
</td>

      <td className='py-1 border border-white text-center w-32'>
  {item.username}
  <FaRegCopy 
    className="inline ml-2 cursor-pointer text-green-700 hover:text-green-900"
    onClick={() => copyText(item.username)}
  />
</td>

      <td className='py-1 border border-white text-center w-32'>
 <span> {"*".repeat( item.password.length)}</span>
  <FaRegCopy 
    className="inline ml-2 cursor-pointer text-green-700 hover:text-green-900"
    onClick={() => copyText(item.password)}
  />
</td>

<td className='py-1 border border-white text-center w-32'>
  <span className="cursor-pointer mx-1" onClick={() => {editPassword(item.id)}}>
    <lord-icon
    src="https://cdn.lordicon.com/exymduqj.json"
    trigger="hover"
    style={{"width":"20px","height":"20px"}}>
</lord-icon>
  </span>
  <span className="cursor-pointer mx-1" onClick={() => {deletePassword(item.id)}}>
    <lord-icon
     src="https://cdn.lordicon.com/jzinekkv.json"
    trigger="hover"
    style={{"width":"20px","height":"20px"}}>
</lord-icon>
  </span>
</td>
    </tr>
        
    })}
  </tbody>
</table>)}
    </div>
   </div>

   


   </>
  )
}

export default Manager
