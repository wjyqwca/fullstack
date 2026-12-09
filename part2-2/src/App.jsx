import { useState, useEffect } from 'react'
import noteService from './services/notes.js'
import Note from './Note.jsx'
import Footer from './components/Footer.jsx'


export default () => {
  const [notes, setNotes] = useState(null)
  const [input, setInput] = useState('')
  //只拿一次数据并赋值给状态变量
  useEffect(() => {
    noteService.getAll()
      .then(response => {
        console.log('get: ', response)
        setNotes(response || []);
      })
  }, [])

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
    noteService.create(newNote).then(response => {
      console.log('post: ', response)
      setNotes(notes.concat(response))    //添加
      setInput('')  //清空输入框
    })
  }

  const changeStatus = (id) => {
    const note = notes.find(n => n.id == id)
    const changedNote = { ...note, important: !note.important }
    noteService.update(id, changedNote)
      .then(response => {
        console.log('put: ', response)
        setNotes(notes.map(n => n.id !== id ? n : response))  //更新
      })
      .catch(error => {
        alert(
          `the note '${note.content}' was already deleted from server`
        )
        setNotes(notes.filter(n => n.id !== id))
      })
  }

  const deleteComponent = (id) => {
    if (confirm(`Are you sure you want to delete this note? id: ${id}`)) {
      noteService.delete(id)
        .then(response => {
          console.log('delete: ', response)
          setNotes(notes.filter(n => n.id !== id))
        })
    }
  }

  return (
    <div>
      <h1>Notes</h1>
      <ul>
        {notes.map(note => <Note key={note.id} note={note} changeStatus={() => changeStatus(note.id)} deleteComponent={() => deleteComponent(note.id)} />)}
      </ul>
      <form onSubmit={handleSubmit}>
        <input type="text" onChange={handleNoteChange} value={input} />
        <button type="submit">+</button>
      </form>
      <br />
      <Footer />
    </div>
  )

}