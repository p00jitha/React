import ProductCard from './ProductCard'

function ProductList({products, cartItems, setCartItems}){
    return(
        <>
        <div
                style={{
                   display:"flex",
                   flexDirection: "row"
                }}
        >
            {products.map((item) => (
                <ProductCard item={item} key={item.id} cartItems={cartItems} setCartItems={setCartItems} />
            ))}

        </div>
        </>
    )
}

export default ProductList;
