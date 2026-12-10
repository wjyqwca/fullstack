/*
 * 服务端状态（notes 列表）全部交给 React Query：
 * - 只用 ['notes'] 一个查询键，列表缓存是这个键唯一的数据来源，彻底替代原来的 notes reducer
 * - 新增、切换重要性用 useMutation，成功后把结果同步回同一份缓存
 * Redux 只保留 filter 这类纯客户端状态，见 src/store/store.js
 */
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import noteService from '../services/note.js'

export const notesQueryKey = ['notes']

// 列表查询：isPending 表示还没拿到过数据（首次加载），后台重新拉取不会切回 pending
export const useNotes = () => {
    const query = useQuery({
        queryKey: notesQueryKey,
        queryFn: noteService.getAll
    })
    return { ...query, notes: query.data ?? [] }
}

// 新增：id 由服务端生成，所以成功后让列表缓存失效，重新拉一次列表
export const useNewNote = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: noteService.create,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: notesQueryKey })
    })
}

// 切换重要性：PUT 返回的就是更新后的 note，直接替换缓存里的那一条，不用重新请求整个列表
export const useToggleImportance = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: noteService.toggleImportance,
        onSuccess: updatedNote => {
            queryClient.setQueryData(notesQueryKey, notes =>
                (notes ?? []).map(note => (note.id === updatedNote.id ? updatedNote : note))
            )
        }
    })
}
