import React, { Component } from "react";
import { type CartItemType } from "../Bai8";

type Props = {
    item: CartItemType;
    removeFromCart: (id: number) => void;
    updateQuantity: (id: number, quantity: number) => void;
};

export default class CartItem extends Component<Props> {
    render() {
        const { item, removeFromCart, updateQuantity } = this.props;
        return (
            <div className="cart-item">
                <img src={item.image} alt={item.name} />
                <div className="info">
                    <h4>{item.name}</h4>
                    <p>{item.price.toLocaleString()}₫</p>
                    <div className="quantity">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                    </div>
                    <button className="remove" onClick={() => removeFromCart(item.id)}>Xóa</button>
                </div>
            </div>
        );
    }
}