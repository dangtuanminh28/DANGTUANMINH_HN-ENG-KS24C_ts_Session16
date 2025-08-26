import React, { Component } from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import "./style.css";

export type Product = {
    id: number;
    name: string;
    price: number;
    image: string;
};

export type CartItemType = Product & { quantity: number };

type State = {
    products: Product[];
    cartItems: CartItemType[];
    error: string;
};

export default class Bai8 extends Component<{}, State> {
    constructor(props: {}) {
        super(props);
        this.state = {
            products: [
                { id: 1, name: "iPhone 14 Pro", price: 25000000, image: "./components/samsung1.jpg" },
                { id: 2, name: "Samsung Galaxy S23", price: 21000000, image: "./components/samsung1.jpg" },
                { id: 3, name: "Xiaomi 13", price: 15000000, image: "./components/samsung1.jpg" },
                { id: 4, name: "Oppo Reno 8", price: 12000000, image: "./components/samsung1.jpg" }
            ],
            cartItems: [],
            error: ""
        };
    }

    componentDidMount() {
        const savedCart = localStorage.getItem("cart");
        if (savedCart) {
            this.setState({ cartItems: JSON.parse(savedCart) });
        }
    }

    componentDidUpdate(_: object, prevState: State) {
        if (prevState.cartItems !== this.state.cartItems) {
            localStorage.setItem("cart", JSON.stringify(this.state.cartItems));
        }
    }

    addToCart = (product: Product) => {
        const { cartItems } = this.state;
        const exists = cartItems.find((item) => item.id === product.id);
        if (exists) {
            this.setState({ error: "Sản phẩm đã có trong giỏ hàng!" });
            return;
        }
        this.setState({ cartItems: [...cartItems, { ...product, quantity: 1 }], error: "" });
    };

    removeFromCart = (id: number) => {
        this.setState((prevState) => ({
            cartItems: prevState.cartItems.filter((item) => item.id !== id)
        }));
    };

    updateQuantity = (id: number, quantity: number) => {
        if (quantity <= 0) return;
        this.setState((prevState) => ({
            cartItems: prevState.cartItems.map((item) =>
                item.id === id ? { ...item, quantity } : item
            )
        }));
    };

    render() {
        const { products, cartItems, error } = this.state;
        return (
            <div className="app-container">
                <h1>Danh sách sản phẩm</h1>
                {error && <div className="error">{error}</div>}
                <div className="main-content">
                    <ProductList products={products} addToCart={this.addToCart} />
                    <Cart
                        cartItems={cartItems}
                        removeFromCart={this.removeFromCart}
                        updateQuantity={this.updateQuantity}
                    />
                </div>
            </div>
        );
    }
}