import React from 'react'
import { useState } from 'react'
import { FaHome, FaSearch } from 'react-icons/fa'
import { useNavigate } from 'react-router'

const MyHeader = ({ title }) => {

  const navigate = useNavigate()
  const [nev, setNev] = useState("")

  const kereso = ()=>{
    navigate("/search/"+nev)
  }

  return (
    <div className='header'>
      <div style={{ textAlign: 'left' }}> <FaHome onClick={() => navigate('/')} style={{ cursor: 'pointer' }} size={26} fill='white' /> </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end' , height:'100%'}}>
        <input placeholder='keresés...' type="text" onChange={(e)=>setNev(e.currentTarget.value)} style={{border:'none', borderBottomLeftRadius:'5px', borderTopLeftRadius:'5px'}}/>
        <FaSearch onClick={()=>kereso()} fill='gray' style={{background:'white', height:'100%', border:'none', borderBottomRightRadius:'5px', borderTopRightRadius:'5px', }} />
      </div>
    </div>
  )
}

export default MyHeader