import React from 'react'
import {Link} from 'react-router-dom'

const Error = () => {
  return (
    <div style={{
        display:'flex',
        flexDirection:'column',
        alignItems:'center'
    }}>
        <img src='https://i.postimg.cc/G3grHRxq/grumpy-cat-404-bandana.jpg' alt='error'/>
        <Link className='btn btn-danger' to='/'>Volver a la home</Link>
    </div>
  )
}

export default Error