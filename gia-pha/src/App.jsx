// import React, { useCallback, useState } from 'react'
// import Hero from './components/Hero'
// import Todo from './components/home/Todo'
// import Counter from './components/home/Counter'
// import { useFetch } from './hook/useFetch'

// import { useState } from "react"
// import AntdTest from "./pages/antd"
import FamilyTree from './components/FamilyTree';


const App = props => {

  // const [item, setItem] = useState({name: "khanhs test name"})
    
  //   const onReset = () => {
  //       const newItem = {name: "name change" + Math.random()}

  //       setItem(newItem)
  //   }


  return (
    <>
      {/* <input value={url} onInput={(e) => setUrl(e.target.value)} />
      <Hero title="vincent test title" testUseCallback={testUseCallback} />
      <div className='text-3xl font-bold underline'>App</div>
      {/* <Todo /> */}
      {/* <Counter /> */}
      {/* <AntdTest data={item} onReset={onReset} /> */}
       <FamilyTree />;
    </>
  )
}

App.propTypes = {}

export default App