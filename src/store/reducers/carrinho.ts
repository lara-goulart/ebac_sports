import { createSlice, PayloadAction } from '@reduxjs/toolkit'

import { Produto } from '../../App'

type CartState = {
  itens: Produto[]
}

const initialState: CartState = {
  itens: []
}

const shoppingCart = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    add: (state, action: PayloadAction<Produto>) => {
      const addCart = action.payload

      if (state.itens.find((product) => product.id === addCart.id)) {
        alert('Item já adicionado')
      } else {
        state.itens.push(addCart)
      }
    }
  }
})

export const { add } = shoppingCart.actions
export default shoppingCart.reducer
