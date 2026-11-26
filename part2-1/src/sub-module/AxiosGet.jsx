import { useState, useEffect } from 'react'
import axios from 'axios'

export default () => {
    const [notes, setNotes] = useState([])
    // 新增：单独的输入框值状态
    const [inputValue, setInputValue] = useState('')

    /*
        组件函数体执行 → 返回 JSX → React 更新 DOM
        → 浏览器绘制 → 然后才回调 useEffect 的函数。
    */
    useEffect(() => {
        console.log('effect')
        axios.get('http://localhost:3001/notes')
            .then(response => {
                console.log('promise fulfilled')
                setNotes(response.data.parts)
            })
            .catch(error => {
                console.error('Error fetching notes:', error)
            })
    }, [])
    console.log('render', notes.length, 'notes')

    const addNote = (e) => {
        e.preventDefault()
        // 使用 inputValue 状态添加一次 note
        setNotes(notes.concat({ name: inputValue, id: notes.length + 1 }))
        // 重置输入框值
        setInputValue('')
    }

    const handleNoteChange = (event) => {
        // 只更新输入框状态，不再直接添加 note
        setInputValue(event.target.value)
    }

    return (
        <>
            <h2>Course Information</h2>
            <ul>
                {notes.map(note => <li key={note.id}>{note.name}</li>)}
            </ul>
            <form onSubmit={addNote}>
                <input
                    type="text"
                    value={inputValue}
                    onChange={handleNoteChange}
                />
                <button type="submit">add</button>
            </form>
        </>
    )
}
