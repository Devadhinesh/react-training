import React from 'react'
import PropsChild from './PropsChild'
import PropsDEfaultChild from './PropsDEfaultChild'

function PropsParent() {
    let user = "devaraj"
    let email = "dev@gmail.com"
  return (
    <div>
      <h1>Parent component</h1>
      <PropsChild name={user} email={email} age="5" />
      <PropsChild name="Dharsan" email="dharsan@gmail.com" age="13" />
      <PropsDEfaultChild>
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sapiente a ipsam beatae expedita impedit numquam architecto vero soluta alias, consequuntur corporis quam. Accusamu
            s, sapiente quam? Hic porro itaque temporibus officia.</p>
      </PropsDEfaultChild>
      <PropsDEfaultChild>
        <h1>This is default child </h1>
      </PropsDEfaultChild>
    </div>
  )
}

export default PropsParent

// two types of components:
// 1. class component(stateful component)
// 2. functional component(later added hooks concept) => before hooks stateless, with the help of hooks , it is also now stateful
// splitting componnets: a single project or a single componnet can be splitted into many componnets
// composition of componnets: mering of splitted componnets is know as composition of components
// props => props means properties; it is used to communicate from parent to child component
