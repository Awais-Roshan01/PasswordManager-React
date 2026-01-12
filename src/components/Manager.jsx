import React from 'react'
import { useRef,useState, useEffect} from 'react'

const Manager = () => {

    const ref = useRef();
    const [form, setform] = useState({site : "" , username : "" , password: ""})
    const [passwordArray, setpasswordArray] = useState([])

   useEffect(() => {
     
        let password = localStorage.getItem("password")
        if(password){
            setpasswordArray(JSON.parse(password))
        }
        
   }, [])
   

    const showPassword = () => {
        if(ref.current.src.includes("icons/hidden.png")){
            ref.current.src = "icons/eye.png"
        }
        else{
            ref.current.src = "icons/hidden.png"
        }
    }

    const savePassword = ()=>{
        setpasswordArray([...passwordArray , form])
        localStorage.setItem("password" , JSON.stringify([...passwordArray , form]))
        console.log([...passwordArray , form]);
        


    }

    const handleChange = (e) =>{
        setform({...form, [e.target.name]: e.target.value})
    }


    
  return (
   <>
   <div className="absolute top-0 z-[-2] h-screen w-screen bg-green-50 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>

<div className="mycontainer">

    <h1 className='text-2xl text font-bold text-center'><span className='text-green-600'>&lt;</span>
            Pass
            <span className='text-green-600'>OP/&gt;</span></h1>
    <p className='text-green-900 text-center text-lg'>Your Own Password Manager</p>
   <div className="text-white flex flex-col p-4 text-black gap-8 items-center">
    <input value={form.site} onChange={handleChange} placeholder='Enter website URL' className='rounded-full text-black border border-green-500 w-full p-4 py-1 pr-24 focus:outline-none' type="text" name='site' id='' />
    <div className='flex w-full justify-between gap-8'>
       <input value={form.username} onChange={handleChange} placeholder='Enter Username' className='rounded-full text-black border border-green-500 w-full p-4 py-1 pr-24 focus:outline-none' type="text" name='username' id='1' />
      <div className="relative w-full">
  <input value={form.password} onChange={handleChange} placeholder="Enter Password"
className="rounded-full text-black border border-green-500 w-full px-4 py-1 pr-24 focus:outline-none" type="text" name='password' id='2'/>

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



  <span>Add Password</span>

</button>

    </div>
    <div className="passwords">
        <h2 className='font-bold text-2xl py-2'>Yours Passwords</h2>
        {passwordArray.length === 0 && (<div>No Password to show</div>)}
        {passwordArray.length !==0 && (<table className="table-auto w-full rounded-md overflow-hidden ">
  <thead className='bg-green-800 text-white'>
    <tr>
      <th className='py-1'>Site</th>
      <th className='py-1'>Username</th>
      <th className='py-1'>Password</th>
    </tr>
  </thead>
  <tbody className='bg-green-100'>
    {passwordArray.map((item,index)=>{
    return <tr key={index}>
      <td className='py-1 border border-white text-center w-32'><a href={item.site} target='_blank'>{item.site}</a></td>
      <td className='py-1 border border-white text-center w-32'>{item.username}</td>
      <td className='py-1 border border-white text-center w-32'>{item.password}</td>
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
