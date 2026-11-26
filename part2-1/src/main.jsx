import { createRoot } from 'react-dom/client'
import Course from './sub-module/Course.jsx'
import AxiosGet from './sub-module/Axios1.jsx'
import AxiosPost from './sub-module/AxiosPost.jsx'

createRoot(document.getElementById('root')).render(<AxiosGet />)

createRoot(document.getElementById('root2')).render(<AxiosPost />)