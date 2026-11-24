import { useState } from 'react';

export default ({ course }) => {
    const [notes, setNotes] = useState(course.parts);
    // //数组函数式方法--reduce
    // const total = parts.reduce((s, p) => {
    //     console.log('what is happening', s, p)
    //     return ++s
    // }, 0)  //0是初始值

    const addNote = (e) => {
        e.preventDefault()
        console.log('button clicked', (e.target))

    }

    const handleNoteChange = (event) => {
        console.log(event.target.value)
        setNotes(notes.concat({ name: event.target.value, id: notes.length + 1 }))
    }

    return (
        <>
<<<<<<< HEAD
            <h2>Course Information(confict-test--demo分支)</h2>
=======
            <h2>Course Information(git-test)</h2>
>>>>>>> git-test
            <ul>
                {notes.map(part => <li key={part.id}>{part.name}</li>)}
            </ul>
            <p>total: {notes.reduce((s) => ++s, 0)}</p>
            <form onSubmit={addNote}>
                <input type="text" value={notes[notes.length - 1].name} onChange={handleNoteChange} />
                <button type="submit">add</button>
            </form>
        </>
    )
}