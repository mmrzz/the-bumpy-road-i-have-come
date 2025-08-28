import { createContext, useMemo, useReducer, type ReactElement } from "react"

export type CartItemType = {
    sku: string,
    name: string,
    price: number,
    quantity: number,
}

type cartStateType = {cart: CartItemType[]}

const initCartState: cartStateType = { cart: [] }

const   REDUCER_ACTION_TYPES = {
    ADD: 'add',
    REMOVE: 'remove', 
    QUANTITY: 'quantity',
    SUBMIT: 'submit'
}

export type ReducerActionType = typeof REDUCER_ACTION_TYPES

export type ReduceAction = {
    type: string,
    payload?: CartItemType,
}

const reducer = (state: cartStateType, action: ReduceAction): cartStateType => {
    switch (action.type) {
        case REDUCER_ACTION_TYPES.ADD: {
            if (!action.payload) {
                throw new Error('missing Cart')
            }

            const {sku, name, price} = action.payload

            const filteredCart: CartItemType[] = state.cart.filter(item => item.sku !== sku)

            const itemExists: CartItemType | undefined = state.cart.find(item => item.sku === sku)

            const quantity: number = itemExists ? itemExists.quantity + 1 : 1

            return {...state , cart: [...filteredCart, {sku, name, price, quantity}]}
        }
        case REDUCER_ACTION_TYPES.REMOVE: {
            if (!action.payload) {
                throw new Error('missing CartItem')
            }

            const {sku} = action.payload

            const filteredCart: CartItemType[] = state.cart.filter(item => item.sku !== sku)

            return { ...state, cart: [...filteredCart]}
        }
        case REDUCER_ACTION_TYPES.QUANTITY: {
            if (!action.payload) {
                throw new Error('missing Cart')
            }

            const {sku, quantity} = action.payload

            const filteredCart: CartItemType[] = state.cart.filter(item => item.sku !== sku)

            const itemExists: CartItemType | undefined = state.cart.find(item => item.sku === sku)

            if (!itemExists) {
                throw new Error(' not in cart ')
            }

            const updatedItem = { ...itemExists, quantity}

            return { ...state , cart: [...filteredCart, updatedItem]}

        }
        case REDUCER_ACTION_TYPES.SUBMIT: {
            return { ...state, cart:[] }
        }
        default:
            throw new Error('undefined action type')
    }
}

const useCartContext = (initCartState: cartStateType) => {
    const [state, dispatch] = useReducer(reducer, initCartState)

    const REDUCER_ACTIONS = useMemo( () => {
        return REDUCER_ACTION_TYPES
    }, [])

    const totalItems: number = state.cart.reduce( (prevValue, cartItem) => {
        return prevValue + cartItem.quantity
    }, 0)

    const totalPrice = new Intl.NumberFormat('en-US' , { style: 'currency', currency: "USD" }).format(
        state.cart.reduce( (prevValue, cartItem) => {
            return prevValue + cartItem.quantity * cartItem.price
        }, 0)
    )

    const cart = state.cart.sort( (a, b) => {
        const itemA = Number(a.sku.slice(-4))
        const itemB = Number(b.sku.slice(-4))

        return itemA - itemB
    })

    return { dispatch, REDUCER_ACTIONS, totalItems, totalPrice, cart }
}

export type UseCartContextType = ReturnType<typeof useCartContext>

const initCartContextState: UseCartContextType = {
    dispatch: () => {},
    REDUCER_ACTIONS: REDUCER_ACTION_TYPES,
    totalItems: 0,
    totalPrice: "",
    cart: [],    
}

export const CartContext = createContext<UseCartContextType> (initCartContextState) 

type ChildrenType = {children?: ReactElement | ReactElement[]}

export const CartProvider = ({children}: ChildrenType): ReactElement => {
    return (
        <CartContext.Provider value={useCartContext(initCartState)}>
            { children }
        </CartContext.Provider>
    )
}

export default CartContext