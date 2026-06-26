import './App.css'
import ItemListContainer from './components/ItemListContainer'
import Navbar from './components/Navbar'
import ItemCount from './components/ItemCount'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ItemDetailContainer from './components/ItemDetailContainer'
import Error from './components/Error'
import Input from './examples/Input'


function App() {


  return (
    <BrowserRouter>
    <Navbar/>
    <Input/>
    <Routes>
      <Route path='/' element={<ItemListContainer saludo='Bienvenidos a mi shop!'/>}/>
       <Route path='/category/:type' element={<ItemListContainer saludo='Estas en la categoria: '/>}/>
      <Route path='/item/:id' element={<ItemDetailContainer/>}/>
      <Route path='*' element={<Error/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
