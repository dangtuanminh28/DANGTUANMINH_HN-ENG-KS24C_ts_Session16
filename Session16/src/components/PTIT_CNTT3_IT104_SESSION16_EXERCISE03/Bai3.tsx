import React, { Component } from 'react'

type State = {
    color: string
    backgroundColor: string
    label: string
}

type Color = {
    color: State[]
}

export default class Bai3 extends Component<{}, Color> {
    constructor(props: {}) {
        super(props)
        this.state = {
            color: [
                {
                    color: 'white',
                    backgroundColor: 'blue',
                    label: 'Primary'
                },
                {
                    color: 'white',
                    backgroundColor: 'gray',
                    label: 'Secondary'
                },
                {
                    color: 'white',
                    backgroundColor: 'green',
                    label: 'Success'
                },
                {
                    color: 'white',
                    backgroundColor: '#ffc107',
                    label: 'Warning'
                },
                {
                    color: 'white',
                    backgroundColor: 'red',
                    label: 'Danger'
                },
                {
                    color: 'black',
                    backgroundColor: 'cyan',
                    label: 'Info'
                },
                {
                    color: 'black',
                    backgroundColor: 'white',
                    label: 'Light'
                },
                {
                    color: 'white',
                    backgroundColor: 'black',
                    label: 'Dark'
                },
                {
                    color: 'blue',
                    backgroundColor: 'transparent',
                    label: 'Link'
                }
            ]
        }
    }

    render() {
        return (
            <div style={{backgroundColor: '#323234'}}>
                {this.state.color.map((item, index) => (
                    <button key={index}
                        style={{
                            color: item.color,
                            backgroundColor: item.backgroundColor,
                            margin: "5px",
                            padding: "10px 15px",
                            border: "none",
                            borderRadius: "5px",
                            cursor: "pointer",
                        }}>
                        {item.label}
                    </button>
                ))}
            </div>
        )
    }
}
