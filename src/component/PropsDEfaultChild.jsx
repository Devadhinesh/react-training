import React from 'react'

function PropsDEfaultChild(props) {
    console.log(props);
    
  return (
    <div>
      {props.children}
    </div>
  )
}

export default PropsDEfaultChild
