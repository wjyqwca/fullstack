import { useSelector } from 'react-redux'
import { useNotes, useToggleImportance } from '../hooks/useNotes.js'

const Note = () => {
    //filter 是客户端状态，仍由 Redux 保管
    const filter = useSelector(state => state.filter)
    const { notes, isPending, isError, error } = useNotes()
    const toggleImportance = useToggleImportance()

    //首次加载：缓存里还没有数据
    if (isPending) {
        return <p>loading notes...</p>
    }

    //请求失败：把真实原因显示出来，不假装成功
    if (isError) {
        return <p style={{ color: 'red' }}>loading notes failed: {error.message}</p>
    }

    const visibleNotes = notes.filter(note => {
        if (filter === 'important') return note.important
        if (filter === 'notImportant') return !note.important
        return true
    })

    //如果为空
    if (visibleNotes.length === 0) {
        return <p style={{ color: 'red' }}>no notes</p>
    }
    return (
        <ul>
            {visibleNotes.map(note =>
                <li key={note.id} onClick={() => toggleImportance.mutate(note)} >
                    {note.content}
                    <strong style={{ color: 'red' }}> {note.important ? 'important' : ''}</strong>       {/* strong粗体 */}
                </li>
            )}
        </ul>
    )
}

export default Note
