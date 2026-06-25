import React from 'react'

// function PropsChild(props) {
    // console.log(props);
    function PropsChild({name,email,age}){
    
  return (
    <div>
      <h1>Child component
        {/* {props.name} */}
        {name}--{email}
      </h1>
    </div>
  )
}

export default PropsChild
