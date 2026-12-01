export default ({ note, changeStatus, deleteComponent }) => {
    return (
        <li className="note">
            {note.content}
            <button onClick={changeStatus}>change</button>
            <button onClick={deleteComponent}>delete</button>
        </li>
    )
}