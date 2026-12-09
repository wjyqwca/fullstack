import { createSlice } from '@reduxjs/toolkit'
import { useDispatch } from 'react-redux'
import { useEffect } from 'react'
import noteService from "../services/note.js"

// const dispatch = useDispatch()
const generateId = () =>
    Number((Math.random() * 1000000).toFixed(0))

/**
 * 依旧是只有当调用dispatch函数才能调用到这里的创建者
 * 可以理解为noteReducer.action导出的函数的返回值只是将入参拼接到一个对象的 payload 属性中
 */
const noteReducer = createSlice({
    name: 'notes',
    initialState: [],
    reducers: {
        setNotes: (state, action) => {
            return action.payload
        },
        //新增
        createNote: (state, action) => {
            state.push(action.payload)
        },
        //切换重要性
        toggleImportanceOf: (state, action) => {
            const note = state.find(n => n.id === action.payload)
            if (note) {
                note.important = !note.important
            }
        }
    }
})
export { noteReducer }  //导出看看怎么个事

// export const setNote = () => {
/* Redux Thunk 中间件在调用这个异步函数时，会主动把 Redux Store 的 dispatch 函数作为参数传进去。*/
// return async (dispatch) => {
//     const notes = noteService.getAll()
//     dispatch(noteReducer.actions.setNotes())
// } 
// }

export const setNotes = () => async (dispatch) => {  //装逼，看不懂往上看
    try {
        const notes = await noteService.getAll();
        dispatch(noteReducer.actions.setNotes(notes))
    } catch (error) {
        console.error('获取笔记失败:', error);
    }
}

export const createNote = (content) => async (dispatch) => {
    const newNote = await noteService.create(content)
    dispatch(noteReducer.actions.createNote(newNote))
}

export const toggleImportanceOf = (note) => async (dispatch) => {
    const newNote = await noteService.toggleImportance(note)
    dispatch(noteReducer.actions.toggleImportanceOf(note.id))  //newNote会返回新结果，可以将toggleImportanceOf创建者改成更新note
}


// 自定义调用函数
// export const createNote = (content) => {
//     return {
//         type: 'notes/newNote',
//         payload: {
//             content: content,
//             important: false,
//             id: generateId()
//         }
//     }
// }

// const generateId = () =>
//     Number((Math.random() * 1000000).toFixed(0))


//redux格式 export const createNote = (content) => {
//     return {
//         type: 'NEW_NOTE',
//         data: {
//             content: content,    //等价于 content
//             important: false,
//             id: generateId()
//         }
//     }
// }


//自定义调用函数 export const toggleImportanceOf = (id) => {
//     return {
//         type: 'notes/toggleImportance',
//         payload: { id }
//     }
// }

// export const { createNote, toggleImportanceOf, setNotes } = noteReducer.actions  //createSlice自动生成的action creator
export default noteReducer.reducer