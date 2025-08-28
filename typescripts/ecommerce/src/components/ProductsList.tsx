import useCart from "../hooks/useCart"
import useProducts from "../hooks/useProducts"
import { type UseProductsContextType } from "../context/ProductProvider"
import type { ReactElement } from "react"
import Product from "./Product"


const ProductsList = () => {

  const { dispatch, REDUCER_ACTIONS, cart } = useCart()
  const { products }: UseProductsContextType = useProducts()

  let pageContent: ReactElement | ReactElement[] = <p>loading ... </p>

  if (products?.length) {
    pageContent = products.map( (product => {

      const inCart: boolean = cart.some(item => item.sku === product.sku)

      return (
        <Product
          key={product.sku}
          product={product}
          dispatch={dispatch} 
          REDUCER_ACTION={REDUCER_ACTIONS}
          inCart={inCart}
        />
      )
    }))
  }

  const content = (
    <main className="main main__products">
      {pageContent}
    </main>
  )

  return content
}

export default ProductsList