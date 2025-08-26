import React, { Component } from 'react'

type ClickCounter = {
    count: number;
}

export default class Bai4 extends Component<{}, ClickCounter> {
    constructor(props: {}) {
        super(props);
        this.state = {
            count: 0
        }
    }

    toggle = () => {
        this.setState({ count: this.state.count + 1 });
    }

    render() {
        return (
            <div>
                <button onClick={this.toggle}>
                    <h2>Click me</h2>
                </button>
                <h2>{this.state.count}</h2>
            </div>
        )
    }
}
