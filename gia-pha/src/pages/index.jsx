// import Todo from "../components/home/Todo"
import { useState } from "react"
import AntdTest from "./antd"

const Index = () => {
    const [item, setItem] = useState({name: "khanhs test name"})
    
    const onReset = () => {
        const newItem = {name: "name change" + Math.random()}

        setItem(newItem)
    }


    return (
        <>
            <div> This is index page.</div>
            {/* <Todo /> */}
            <AntdTest data={item} onReset={onReset} />
        </>

    )
}