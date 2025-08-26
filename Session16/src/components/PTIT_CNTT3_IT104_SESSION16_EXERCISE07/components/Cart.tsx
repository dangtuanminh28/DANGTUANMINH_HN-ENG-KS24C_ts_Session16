import React, { Component } from "react";
import { type CartItemType } from "../Bai7";
import CartItem from "./CartItem";

type Props = {
    cartItems: CartItemType[];
    removeFromCart: (id: number) => void;
    updateQuantity: (id: number, quantity: number) => void;
};

export default class Cart extends Component<Props> {
    render() {
        const { cartItems, removeFromCart, updateQuantity } = this.props;
        const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

        return (
            <div className="cart">
                <h2>Giỏ hàng</h2>
                {cartItems.length === 0 ? (
                    <p>Chưa có sản phẩm</p>
                ) : (
                    <div>
                        {cartItems.map((item) => (
                            <CartItem
                                key={item.id}
                                item={item}
                                removeFromCart={removeFromCart}
                                updateQuantity={updateQuantity}
                            />
                        ))}
                        <h3>Tổng: {total.toLocaleString()}₫</h3>
                    </div>
                )}
            </div>
        );
    }
}