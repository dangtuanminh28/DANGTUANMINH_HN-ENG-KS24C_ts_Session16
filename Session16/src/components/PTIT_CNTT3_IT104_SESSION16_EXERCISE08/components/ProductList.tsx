import React, { Component } from "react";
import { type Product } from "../Bai8";
import ProductCart from "./ProductCart";

type Props = {
    products: Product[];
    addToCart: (product: Product) => void;
};

export default class ProductList extends Component<Props> {
    render() {
        const { products, addToCart } = this.props;
        return (
            <div className="product-list">
                {products.map((product) => (
                    <ProductCart key={product.id} product={product} addToCart={addToCart} />
                ))}
            </div>
        );
    }
}