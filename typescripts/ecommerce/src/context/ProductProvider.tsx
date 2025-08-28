import { createContext, useState, useEffect, type ReactElement } from "react"

export type ProductType = {
    sku: string, 
    name: string,
    price: number,
}

const inintState: ProductType[] = []




export type UseProductsContextType = { products: ProductType[] }

const inintContextState: UseProductsContextType = {products: []}

const ProductsContext = createContext<UseProductsContextType>(inintContextState)

type ChildrenType = {children?: ReactElement | ReactElement[]}

export const ProductsProvider = ({ children }: ChildrenType): ReactElement => {
    const [products, setProducts] = useState<ProductType[]>(inintState)

    useEffect(() => {
        const fetchProducts = async (): Promise<ProductType[]> => {
            const data: ProductType[] = await fetch('http://localhost:3500/products').then( res => { 
                return res.json()
            }).catch(err => {
                if (err instanceof Error) console.log(err.message)
            })
            
            return data
        }

        fetchProducts().then(products => setProducts(products))
    },[])

    return (
        <ProductsContext.Provider value={{ products }}>
            {children}
        </ProductsContext.Provider>
    )
}

export default ProductsContext