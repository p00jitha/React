import { useState } from "react";

function ProductCard(props){
    const [quantity, setQuantity] = useState(1);
    function addToCart(id){
        const existingItem = props.cartItems.find(
            (item) => item.id === id
        );
        if (existingItem) {
            props.setCartItems(
                props.cartItems.map((item) =>
                    item.id === id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                )
            );
        } else {
            props.setCartItems([...props.cartItems, { ...props.item, quantity }]);
        }
        setQuantity(1);
    }
    return(
        <>
            <div
                style={{
                    border: "1px solid gray",
                    padding: "10px",
                    margin: "10px"
                }}
                >
                <h3>{props.item.name}</h3>
                <p>₹{props.item.price}</p>
                <div style={{display: "flex", alignItems: "center", gap: "5px"}}>
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                    <input type="text" value={quantity} onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))} 
                    style={{width:"40px",height:"30px", textAlign:"center"}}
                    />
                    <button onClick={() => setQuantity(quantity + 1)}>+</button>
                </div>
                <button onClick={() => addToCart(props.item.id)} style={{marginTop:"10px"}}>
                    Add to cart
                </button>
            </div>
        </>
    )
}

export default ProductCard;