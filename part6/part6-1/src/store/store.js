import { createStore, combineReducers } from 'redux'
import { configureStore } from '@reduxjs/toolkit'
import noteReducer from '../reducers/noteReducer'
import filterReducer from '../reducers/filterReducer'

//(redux)创建store,notes和filter分别对应两个reducer,也是state的两个属性
// const store = createStore(combineReducers({
//     notes: noteReducer,
//     filter: filterReducer
// }))

//(toolkit)
const store = configureStore({
    reducer: {
        notes: noteReducer,
        filter: filterReducer
    }
})
export default store