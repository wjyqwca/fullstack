import { createNote, toggleImportanceOf } from './reducers/noteReducer'
import { useSelector, useDispatch } from 'react-redux'
import NewNote from './component/NewNote.jsx'
import Note from './component/Note.jsx'
import Filter from './component/Filter.jsx'

const App = () => {

  return (
    <>
      <NewNote />
      <Filter />
      <Note />

    </>
  )
}

export default App