/*
    新增note：提交走 React Query 的 useMutation，不再 dispatch 到 Redux
*/
import { useNewNote } from '../hooks/useNotes.js'

const NewNote = () => {
    const newNote = useNewNote()

    const addNote = (event) => {
        event.preventDefault()
        const input = event.target.note
        const content = input.value.trim()
        if (!content) return
        newNote.mutate(content, {
            //服务端保存成功后再清空输入框，失败时保留用户输入
            onSuccess: () => { input.value = '' }
        })
    }

    return (
        <>
            <form onSubmit={addNote}>
                <input name="note" />
                <button type="submit" disabled={newNote.isPending}>add</button>
            </form>
            {newNote.isError && <p style={{ color: 'red' }}>add note failed: {newNote.error.message}</p>}
        </>
    )
}

export default NewNote
