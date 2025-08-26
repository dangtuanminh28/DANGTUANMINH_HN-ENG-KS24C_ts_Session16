import React, { Component } from "react";
import { type Product } from "../Bai7";

type Props = {
    product: Product;
    addToCart: (product: Product) => void;
};

export default class ProductCart extends Component<Props> {
    render() {
        const { product, addToCart } = this.props;
        return (
            <div className="product-card">
                <img src={product.image} alt={product.name} />
                <h3>{product.name}</h3>
                <p>{product.price.toLocaleString()}₫</p>
                <button onClick={() => addToCart(product)}>Add to Cart</button>
            </div>
        );
    }
}