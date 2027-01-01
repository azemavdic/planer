import { configureStore } from '@reduxjs/toolkit'
import pretragaReducer from './pretragaSlice'
import { emptySplitApi } from './api/emptySplitApi'
import modalSlice from './modalSlice'
import editingItemSlice from './editingItemSlice'

export const store = configureStore({
  reducer: {
    modal: modalSlice,
    edit: editingItemSlice,
    pretraga: pretragaReducer,
    [emptySplitApi.reducerPath]: emptySplitApi.reducer,
  },
  middleware: (gDM) => gDM().concat(emptySplitApi.middleware),
})
