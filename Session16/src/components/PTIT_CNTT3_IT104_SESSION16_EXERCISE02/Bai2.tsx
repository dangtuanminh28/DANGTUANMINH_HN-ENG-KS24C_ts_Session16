import React, { Component } from 'react'

type isLoggedIn = {
    login: boolean;
}

export default class Bai2 extends Component<{}, isLoggedIn> {
    constructor(props: {}) {
        super(props);
         {
            this.state = {
                login: false
            }
        }
    }

    toggle = () => {
        this.setState((item) => ({
           login: !item.login
        }));
    }
    render() {
        return (
            <div>
                {
                    this.state.login ? (
                        <div>
                            <h2>Xin chào, User!</h2>
                            <button onClick={this.toggle}>Đăng xuất</button>
                        </div >
                    )

                        : (<div>
                            <h2>Vui lòng đăng nhập để tiếp tục</h2>
                            <button onClick={this.toggle}>Đăng Nhập</button>
                        </div>)
                }
            </div>
        )
    }
}
