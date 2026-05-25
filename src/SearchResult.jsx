import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useParams } from 'react-router'
import MyHeader from './MyHeader'
import MyFooter from './MyFooter'
import axios from 'axios'

const SearchResult = () => {

const baseURL = "http://localhost:8000/api/"
const [flowers, setFlowers] = useState([])

const {nev} = useParams()

const getFlowers = async (setFlowers)=>{
    const resp = await axios.get(baseURL+"search/"+nev)
    setFlowers(resp.data)
}

const navigate = useNavigate()

useEffect(()=>{
    getFlowers(setFlowers)
},[])

  return (
    <div style={{display:"flex", flexDirection:'column', height:'100vh', alignItems:'center', margin:'auto'}}>
    <MyHeader/>
        <div style={{flex:1, display:'flex', alignItems:'center', justifyContent:'center', color:'white' }}>
                            <h1 style={{position:'absolute', top:'65px', right:0}}>Nevenincs Bt.</h1>
            <div style={{backgroundColor:'rgba(0,0,0,0.5)', marginTop:'70px', borderRadius:'10px',padding:'10px', display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column', flexWrap:'wrap', maxWidth:'1100px'}}>
                
                {flowers && flowers.length > 0 && <h1 style={{width:'100%'}}>Találatok a keresett kifejezésre: {nev}</h1>}
                
                {flowers && flowers.length > 0 ? flowers.map((obj, ind) =>
                    <div key={`kis${ind}`} style={{display:'flex', flexWrap:'wrap', justifyContent:'space-between', padding:'10px'}}>
                        <div className='tores' style={{display:'flex'}}> <img className='tores' src={obj.kepUrl} alt="" /> </div>
                        <div className='tores' style={{display:'flex', flexDirection:'column', alignItems:'start', justifyContent:'space-around', textAlign:'justify'}}>
                            <h3>{obj.nev}</h3>
                            <p >{obj.leiras}</p>
                            <div style={{display:'flex', justifyContent:'space-between', width:'100%'}}> <p>Raktáron: {obj.keszlet} db</p> <p>Ár: {obj.ar} Ft</p> </div>
                        </div>
                    </div>
                ) : 
                    <div key="nincs" style={{display:'flex', flexWrap:'wrap', justifyContent:'space-between', padding:'10px'}}>
                        <h1 style={{width:'100%'}}>A keresett kifejezére {nev} nincs találat</h1>
                    </div>
                }
            </div>
        </div>
    <MyFooter/>
    </div>
  )
}

export default SearchResult