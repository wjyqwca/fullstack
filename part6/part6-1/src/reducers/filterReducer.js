/**
 * 过滤器reducer，状态是一个字符串 
 * createSlice 内部集成了 Immer 库：
 * Immer 代理了 state：你写进去的 state 并不是原始数组，而是一个可追踪修改的“草稿（Draft）”。
   自动生成新状态：像 state.push(...)、note.important = !note.important 这种看似“原地修改”的操作，会被 Immer 记录下来；
   函数执行完后，Immer 会自动产出一份全新的不可变状态返回给 Redux Store，所以不需要手动 return。
 */

import { createSlice } from '@reduxjs/toolkit'

const filterReducer = createSlice({
    name: 'filter',
    initialState: 'all',      //createSlice接收对象的属性刚好是initialState，用来初始化state
    reducers: {
        filterByImportant: (state, action) => {
            return action.payload  //整体替换
        }
    }
})

/*
 * thunk 动作：configureStore 内置了 redux-thunk，dispatch 它会把这个函数交给中间件执行，
 * 并把 dispatch 和 getState 作为参数传进来
 */
export const filterByImportant = (filter) => {
    return (dispatch, getState) => {
        //filter 没变化就没有必要 dispatch，避免订阅者多余的重渲染
        if (getState().filter === filter) return
        dispatch(filterReducer.actions.filterByImportant(filter))
    }
}

export default filterReducer.reducer
