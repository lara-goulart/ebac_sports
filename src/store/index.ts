import { configureStore } from '@reduxjs/toolkit'
import shoppingCartReducer from './reducers/carrinho'

export const store = configureStore({
  reducer: {
    shoppingCart: shoppingCartReducer
  }
})

export type RootReducer = ReturnType<typeof store.getState>
