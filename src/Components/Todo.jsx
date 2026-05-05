import React, { useEffect, useRef, useState } from 'react'
import './Todo.css'
import TodoItems from './TodoItems'

const Todo = () => {
    const [todos, setToDos] = useState([])
    const inputRef = useRef(null)
    const count = useRef(0) // ✅ use useRef instead of let, persists across renders

    const add = () => {
        if (!inputRef.current.value.trim()) return // ✅ prevent empty todos

        const newTodos = [...todos, { no: count.current++, text: inputRef.current.value, display: "" }]
        setToDos(newTodos)
        localStorage.setItem("todos", JSON.stringify(newTodos))       // ✅ save immediately
        localStorage.setItem("todos_count", count.current)
        inputRef.current.value = ""
    }

    useEffect(() => {
        const savedTodos = localStorage.getItem("todos")
        const savedCount = localStorage.getItem("todos_count")

        if (savedTodos) setToDos(JSON.parse(savedTodos))              // ✅ guard against null
        if (savedCount) count.current = parseInt(savedCount)          // ✅ restore count properly
    }, [])

    return (
        <div className='todo'>
            <div className='todo-header'>ToDo-List</div>
            <div className='todo-add'>
                <input
                    ref={inputRef}
                    type='text'
                    placeholder='Add Task'
                    className='todo-input'
                    onKeyDown={(e) => e.key === 'Enter' && add()} // ✅ add on Enter key
                />
                <div className="todo-add-btn" onClick={add}>Add</div>
            </div>
            <div className="todo-list">
                {todos.map((item, index) => (
                    <TodoItems
                        key={item.no}             // ✅ use item.no, not index (more stable)
                        setTodos={setToDos}
                        no={item.no}
                        display={item.display}
                        text={item.text}
                    />
                ))}
            </div>
        </div>
    )
}

export default Todo