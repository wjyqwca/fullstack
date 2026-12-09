/*
    新增note
*/
import { useDispatch } from 'react-redux'
import { createNote } from '../reducers/noteReducer'
import noteService from "../services/note.js"

const NewNote = () => {
    const dispatch = useDispatch()

    const addNote = async (event) => {
        event.preventDefault()
        const content = event.target.note.value
        event.target.note.value = '' //清空输入框
        dispatch(createNote(content))
    }

    return (
        <form onSubmit={addNote}>
            <input name="note" />
            <button type="submit">add</button>
        </form>
    )
}

export default NewNote