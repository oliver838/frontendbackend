import { BrowserRouter, Route } from 'react-router'
import './App.css'
import Home from './Home'
import { Routes } from 'react-router'
import FlowersByCateg from './FlowersByCateg'
import SearchResult from './SearchResult'

function App() {

  return (

    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/flowersbycateg/:id' element={<FlowersByCateg/>}/>
        <Route path='/search/:nev' element={<SearchResult/>}/>
      </Routes>
    </BrowserRouter>
    
  )
}

export default App
