function Cart({cartItems, setCartItems}){

    function updateQuantity(index, newQuantity){
        setCartItems((prevItems) =>
            prevItems.map((item, itemIndex) =>
                itemIndex === index
                    ? { ...item, quantity: Math.max(1, newQuantity) }
                    : item
            )
        );
    }

    return(
        <>
           {cartItems.length === 0 ? (
                <p>Your cart is empty</p>
            ) : (
                <>
                    <h2>Cart Items</h2>

                    <div style={{
                        display: "flex",
                        flexDirection: "row",
                        gap: "10px"
                    }}>
                        {cartItems.map((item, index) => (
                            <div key={index} style={{
                                border: "1px solid gray",
                                padding: "10px"
                            }}>
                                <p>{item.name}</p>
                                <p>₹{item.price}</p>
                                <div style={{display: "flex", alignItems: "center", gap: "5px"}}>
                                    <button onClick={() => updateQuantity(index, (item.quantity || 1) - 1)}>-</button>
                                    <input
                                        type="text"
                                        value={item.quantity || 1}
                                        onChange={(e) => updateQuantity(index, parseInt(e.target.value, 10) || 1)}
                                        style={{width:"40px",height:"30px", textAlign:"center"}}
                                    />
                                    <button onClick={() => updateQuantity(index, (item.quantity || 1) + 1)}>+</button>
                                </div>
                                <button onClick={() => setCartItems(cartItems.filter((_, i) => i !== index))} style={{marginTop:"10px"}}>
                                    Delete item
                                </button>
                            </div>
                        ))}
                    </div>

                    <div style={{marginTop:"20px", fontWeight:"bold"}}>
                        Total: ₹{cartItems.reduce((total, item) => total + (item.price * (item.quantity || 1)), 0)}
                    </div>
                </>
            )}
        </>
    )
}

export default Cart;
