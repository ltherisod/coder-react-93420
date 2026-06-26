import React, { useState } from 'react'

const Input = () => {
  const [name, setName]= useState('')

  const inputHandler = (event)=>{
    // console.log(event)
    //  console.log(event.target)
    //   console.log(event.target.value)
    setName(event.target.value)
  }

  
  return (
    <div>
        <h2>Input</h2>
        <input className='form-control' placeholder='Ingrese su nombre' name='name' type='text' onChange={inputHandler}/>
        <p>{name}</p>

    </div>
  )
}

export default Input