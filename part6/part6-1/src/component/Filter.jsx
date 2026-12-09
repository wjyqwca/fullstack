import { useDispatch } from 'react-redux'
import { filterByImportant } from '../reducers/filterReducer.js'

export default function Filter() {
    const dispatch = useDispatch()
    return (
        <div>
            <input type="radio" name="filter" value="all" onChange={() => dispatch(filterByImportant('all'))} /> all
            <input type="radio" name="filter" value="important" onChange={() => dispatch(filterByImportant('important'))} /> important
            <input type="radio" name="filter" value="not important" onChange={() => dispatch(filterByImportant('notImportant'))} /> notImportant
        </div>
    )
}