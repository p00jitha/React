import SearchBar from './components/SearchBar'
import ProductList from './components/ProductList'
import Cart from './components/Cart'
import productsData from '../data/product'
import {useState} from 'react'

function Product(){
    const [search,setSearch] = useState("");
    const [cartItems,setCartItems] = useState([]);

    const filteredProducts = productsData.filter(
        (product) =>
        product.name
            .toLowerCase()
            .startsWith(search.trim().toLowerCase())
    );

    return (
        <>
            <SearchBar search={search} setSearch={setSearch}/>
            <ProductList products={filteredProducts} cartItems={cartItems} setCartItems={setCartItems}/>
            <Cart  cartItems={cartItems} setCartItems={setCartItems}/>
        </>
    )
}

export default Product;