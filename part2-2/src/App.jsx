import { useState, useEffect } from 'react'
import axios from 'axios'

export default () => {
  const [notes, setNotes] = useState([])
  const [input, setInput] = useState('')
  //只拿一次数据并赋值给状态变量
  useEffect(() => {
    axios.get('http://localhost:3001/notes').then(response => {
      console.log('get: ', response)
      setNotes(response.data)
    })
  }, [])


  const newNote = {
    id: "4",
    "content": "Post request from React",
    "date": "2026-06-01T19:20:14.298Z",
    "important": true
  }



  //只更新input状态
  const handleNoteChange = (e) => {
    setInput(e.target.value)
  }

  const handleSubmit = (e) => {
    e.preventDefault()  //阻止默认刷新页面
    const newNote = {
      id: notes.length + 1,
      "content": input,
      "date": "2026-06-01T19:20:14.298Z",
      "important": true
    }
    //加到服务端与notes状态中
    axios.post('http://localhost:3001/notes', newNote).then(response => {
      console.log('post: ', response)
      setNotes(notes.concat(response.data))    //添加
      setInput('')  //清空输入框
    })
  }

  return (
    <div>
      <h1>Notes</h1>
      <ul>
        {notes.map(note => <li key={note.id}>{note.content}</li>)}
      </ul>
      <form onSubmit={handleSubmit}>
        <input type="text" onChange={handleNoteChange} value={input} />
        <button type="submit">+</button>
      </form>
    </div>
  )

}