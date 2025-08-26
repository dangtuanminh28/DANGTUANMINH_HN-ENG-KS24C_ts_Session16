import React, { Component } from 'react';

type State = {
    subjects: string[];
};

export default class Bai1 extends Component<{}, State> {
    constructor(props: {}) {
        super(props);
        this.state = {
            subjects: ["Toán", "Văn", "Hóa", "Anh", "Sinh"]
        };
    }

    render() {
        return (
            <div style={{ textAlign: 'center', backgroundColor: 'black' }}>
                <h1 style={{ color: 'white' }}>Danh sách môn học</h1>
                <div>
                    {this.state.subjects.map((subject, index) => (
                        <p style={{
                            color: '#01579b', backgroundColor: '#e0f7fa', margin: "10px 40pc",
                            padding: "10px",
                            borderRadius: "6px",
                        }} key={index}>{subject}</p>
                    ))}
                </div>
            </div>
        );
    }
}