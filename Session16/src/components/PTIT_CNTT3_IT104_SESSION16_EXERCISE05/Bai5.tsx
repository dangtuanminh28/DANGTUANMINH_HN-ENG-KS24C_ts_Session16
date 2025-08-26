import React, { Component } from 'react'

type User = {
    name: string,
    email: string,
    age: string
};

type StateType = {
    user: User;
    error: string;
    checkEmail: boolean;
    checkAge: boolean;
};

export default class Bai5 extends Component<object, StateType> {
    constructor(props: object) {
        super(props);
        this.state = {
            user: { name: "", email: "", age: "" },
            error: "",
            checkEmail: false,
            checkAge: false,
        };
    }

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        this.setState({
            user: { ...this.state.user, [name]: value },
            error: "",
            checkEmail: name === 'email' ? false : this.state.checkEmail,
            checkAge: name === 'age' ? false : this.state.checkAge,
        });
    };

    handleSubmitted = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const { email, age } = this.state.user;

        let error = "";
        let emailOk = false;
        let ageOk = false;

        if (!email.includes('@')) {
            error = "Email không hợp lệ";
            emailOk = false;
        } else {
            emailOk = true;
        }

        if (Number(age) < 0) {
            error = "Tuổi không được âm";
            ageOk = false;
        } else {
            ageOk = true;
        }

        this.setState({
            error,
            checkEmail: emailOk,
            checkAge: ageOk,
        });
    };

    ResetForm = () => {
        this.setState({
            user: { name: "", email: "", age: "" },
            error: "",
            checkEmail: false,
            checkAge: false,
        });
    };

    render() {
        const { name, email, age } = this.state.user;
        const { error, checkEmail, checkAge } = this.state;

        return (
            <div>
                <h2>Nhập thông tin người dùng</h2>
                <form onSubmit={this.handleSubmitted}>
                    <input placeholder="Họ tên" type="text" value={name} onChange={this.handleChange} /><br />

                    <input placeholder="Email" type="text" value={email} onChange={this.handleChange} /><br />

                    <input placeholder="Tuổi" type="number" value={age} onChange={this.handleChange} /><br />

                    {error && <p style={{ color: "red" }}>{error}</p>}

                    {checkEmail && checkAge && (
                        <p style={{ color: 'green' }}>Họ tên: {name}, Email: {email}, Tuổi: {age}</p>
                    )}

                    <button type="submit">Gửi</button>
                    <button type="button" onClick={this.ResetForm}>Xoá</button>
                </form>
            </div>
        );
    }
}