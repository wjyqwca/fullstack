import { configureStore } from '@reduxjs/toolkit'
import filterReducer from '../reducers/filterReducer'

/*
 * notes 列表属于服务端状态，已整体交给 React Query 管理（src/hooks/useNotes.js），
 * 所以 Redux 里只剩 filter 这类纯客户端状态。
 * configureStore 默认已内置 redux-thunk，filterReducer.js 里的 thunk 动作可以直接 dispatch。
 */
const store = configureStore({
    reducer: {
        filter: filterReducer
    }
})
export default store
