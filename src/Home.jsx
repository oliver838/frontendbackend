import React from 'react'
import MyHeader from './MyHeader'
import MyFooter from './MyFooter'
import { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router'

const Home = () => {

const baseURL = "http://localhost:8000/api/"
const [categories, setCategories] = useState([])

const getCategories = async (setCategories)=>{
    const resp = await axios.get(baseURL+"categories")
    setCategories(resp.data)
}

const navigate = useNavigate()

useEffect(()=>{
    getCategories(setCategories)
},[])

  return (
    <div style={{display:"flex", flexDirection:'column', height:'100vh', alignItems:'center', margin:'auto'}}>
    <MyHeader/>
        <div style={{flex:1, display:'flex', alignItems:'center', justifyContent:'center', color:'white' }}>
            <div className='kinti' style={{backgroundColor:'rgba(0,0,0,0.5)', borderRadius:'10px',padding:'10px', display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column', maxWidth:'1100px'}}>
                <h1 style={{position:'absolute', top:'65px', right:0}}>Nevenincs Bt.</h1>
                <h2>Vetőmagok - Mindenféle, minden mennyiségben</h2>
                <p>Válasszon az alábbi termék kategóriákból:</p>
                {categories && categories.map(obj =>
                    <p key={obj.id} onClick={()=>navigate("/flowersbycateg/"+obj.id)} style={{textDecoration:'underline', padding:'10px', fontWeight:'bold'}}>{obj.nev}</p>
                )}
            </div>
        </div>
    <MyFooter/>
    </div>
  )
}

export default Home

