import React from 'react'
//1. Se importa de react
import {useState, useEffect} from 'react'


const ItemCount = ({stock, onAdd}) => {
    //declaro
    const[count, setCount ]= useState(1) 

//const [variableDeEstado, FuncionModificadora]= useState(ValorInicial)

const sumar = ()=> {
    if(count < stock){
        //modifico
        setCount(count + 1)
    }
}
const restar= ()=> {
    if(count > 0){

        setCount(count - 1)
    }
}

const purchase = ()=> {
    onAdd(count)
}







console.log('ItemCount')
  return (
    <div>
        <button className='btn btn-danger' onClick={restar} disabled={count === 0}>-</button>
        <span className='btn '>{count}</span>
        <button className='btn btn-success' onClick={sumar}>+</button>
        {/* <button className='btn btn-primary' disabled={count === 0 || stock === 0} onClick={()=>onAdd(count)}>Comprar</button> */}
         <button className='btn btn-primary' disabled={count === 0 || stock === 0} onClick={purchase}>Comprar</button>
    </div>
  )
}

export default ItemCount