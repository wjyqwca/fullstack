import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { toggleImportanceOf, noteReducer } from '../reducers/noteReducer'
import { setNotes } from '../reducers/noteReducer'
import noteService from "../services/note.js"



const Note = () => {
    console.log('noteReducer=> ', noteReducer)

    const dispatch = useDispatch()
    const notes = useSelector(state => {
        console.log('state=> ', state)
        if (state.filter === 'all') {
            return state.notes
        }
        if (state.filter === 'important') {
            return state.notes.filter(note => note.important)
        }
        if (state.filter === 'notImportant') {
            return state.notes.filter(note => !note.important)
        }
    })

    //初始化
    useEffect(() => {
        dispatch(setNotes())
    }, [])

    //如果为空
    if (!notes || notes.length === 0) {
        return <p style={{ color: 'red' }}>no notes</p>
    }
    return (
        <ul>
            {notes.map(note =>
                <li key={note.id} onClick={() => dispatch(toggleImportanceOf(note))} >
                    {note.content}
                    <strong style={{ color: 'red' }}> {note.important ? 'important' : ''}</strong>       {/* strong粗体 */}
                </li>
            )}
        </ul>
    )
}

export default Note