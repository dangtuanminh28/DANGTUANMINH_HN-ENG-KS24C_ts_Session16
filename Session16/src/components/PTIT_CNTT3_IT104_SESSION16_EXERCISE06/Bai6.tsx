import React, { Component } from "react";

type State = {
    isDarkMode: boolean;
};

export default class Bai6 extends Component<{}, State> {
    constructor(props: {}) {
        super(props);
        this.state = {
            isDarkMode: false
        };
    }

    toggleTheme = () => {
        this.setState({ isDarkMode: !this.state.isDarkMode });
    };

    render() {
        const { isDarkMode } = this.state;

        return (
            <div style={{ backgroundColor: isDarkMode ? "black" : "white", color: isDarkMode ? "white" : "black"}}>

                <h2>{isDarkMode ? "🌙 Chế độ Tối đang bật" : "☀️ Chế độ Sáng đang bật"}</h2>
                <button onClick={this.toggleTheme} style={{backgroundColor: 'blue', color: 'white'}}>Chuyển theme</button>
            </div>
        );
    }
}
