import { configureStore } from '@reduxjs/toolkit'
import shoppingCartReducer from './reducers/carrinho'
import api from '../services/api'

export const store = configureStore({
  reducer: {
    shoppingCart: shoppingCartReducer,
    [api.reducerPath]: api.reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware)
})

export type RootReducer = ReturnType<typeof store.getState>
