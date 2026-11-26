import axios from 'axios'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Course from './sub-module/Course.jsx'

//发出请求，返回一个promise对象
// const promise = axios.get('http://localhost:3001/notes')
// console.log(promise)


//拿到数据,并展示

axios.get('http://localhost:3001/notes').then(response => {
    console.log(response)
    const course = response.data
    console.log(course)
    createRoot(document.getElementById('root')).render(<Course course={course} />)
}).catch(error => {
    console.log(error)
    // 这里会执行，error 就是失败时返回的东西
    createRoot(document.getElementById('root')).render(
        <>
            <h1>请求出错了</h1>
            <p>{error}</p>   {/* AxiosError: Request failed with status code 404*/}
        </>
    )
    console.log('请求出错了：', error)
})