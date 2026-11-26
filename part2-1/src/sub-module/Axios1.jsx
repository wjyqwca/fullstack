import { useState, useEffect } from 'react'
import axios from 'axios'

export default () => {
    const [notes, setNotes] = useState([])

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
        console.log('button clicked', (e.target))
        setNotes(notes.concat({ name: inputValue, id: notes.length + 1 }))
    }

    const handleNoteChange = (event) => {
        console.log(event.target.value)
        setNotes(notes.concat({ name: event.target.value, id: notes.length + 1 }))
    }

    return (
        <>
            <h2>Course Information</h2>
            <ul>
                {notes.map(note => <li key={note.id}>{note.name}</li>)}
            </ul>
            <form onSubmit={addNote}>
                <input type="text" value={notes.length > 0 ? notes[notes.length - 1].name : ''} onChange={handleNoteChange} />
                <button type="submit">add</button>
            </form>
        </>
    )
}