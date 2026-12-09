import axios from 'axios'

const baseUrl = 'http://localhost:3001/notes'

//获取所有note
const getAll = async () => {
    const response = await axios.get(baseUrl)
    return response.data
}

//创建新note
const create = async (content) => {
    const template = {
        content: content,
        important: false,
        id: Math.floor(Math.random() * 1000000)
    }
    const response = await axios.post(baseUrl, template)
    return response.data
}

const toggleImportance = async (note) => {
    //put是完整更新，patch是部分更新，所以修改一个属性肯定是patch请求
    const response = await axios.put(`${baseUrl}/${note.id}`, { ...note, important: !note.important })
    return response.data
}

export default { getAll, create, toggleImportance } 