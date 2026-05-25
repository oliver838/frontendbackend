import React from 'react'
import { FaPhone } from 'react-icons/fa'
import { MdOutlineEmail } from 'react-icons/md'

const MyFooter = () => {
  return (
    <div className='footer'>
      
      <p style={{color:'white'}}> <b> Kapcsolat:</b> <FaPhone /> 06-70/111-1111  </p> <MdOutlineEmail fill='white'/> <p style={{color:'white'}}>nevenincsbt@gmail.com </p>
    </div>
  )
}

export default MyFooter