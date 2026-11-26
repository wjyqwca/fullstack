import axios from 'axios'
import { useState, useEffect } from 'react'

export default () => {
    const [notes, setNotes] = useState([])

    const part = {
        "id": 2,
        "name": "post request test",
    }
    //新增part到json-server,[]组件挂在一次就运行一次，不会重复发送post请求（不会在重新渲染组件的时候再次执行）
    useEffect(() => {
        axios.post('http://localhost:3001/notes', part)
            .then(response => {
                console.log('POST request successful:', response)
                // setNotes(notes.concat(response.data.parts))  // 将新添加的 part 添加到 notes 状态中
            })
    }, [])


    return (
        <>
        </>
    )
}