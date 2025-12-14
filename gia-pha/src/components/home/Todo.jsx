import { useState, useRef, useEffect } from "react"
import styles from './Todo.module.scss'

function Todo() {
    const [todoInput, setTodoInput] = useState('')
    const [todos, setTodos] = useState([])
    const inputRef = useRef()
    const [type, setType] = useState('posts')
    
    

    useEffect(() => {
        const controller = new AbortController()

        fetch(`https://jsonplaceholder.typicode.com/${type}`, { signal: controller.signal })
            .then(response => response.json())
            .then((response) => {
                setTodos(response)
            })

        return () => {
            controller.abort()
        }
    }, [type])

    const handleDelete = (index) => {
        setTodos((prevTodos) => {
            let newTodos = [...prevTodos]
            newTodos.splice(index, 1)

            return newTodos
        })
    }

    const handleAdd = () => {
        setTodos((prevTodos) => {
            return [...prevTodos, todoInput]
        })
        
        setTodoInput('')
        inputRef.current.focus()

    }
    
    return (
        <>
            <div className="input-container">
                <input ref={inputRef} value={todoInput} onChange={(e) => setTodoInput(e.target.value)} />
                <button onClick={handleAdd}>Add</button>
            </div>

            <div className={styles.tabs}>
                <button className={styles.tabItem} onClick={() => setType('posts')}>todos</button>
                <button onClick={() => setType('comments')}>comments</button>
                <button onClick={() => setType('photos')}>post</button>
            </div>

            <div className="todo-list">
                {
                    todos.map((item, index) => (
                        <div className={styles.todoItem} key={index}>
                            <div>{item.title ?? item.name}</div>
                            <button onClick={() => handleDelete(index)}>X</button>
                        </div>
                    ))
                }
            </div>
        </>
    )
}

export default Todo