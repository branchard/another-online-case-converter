import * as React from 'react';

interface Props {
    text: string;
}

export default class Counter extends React.Component<Props> {
    render() {
        const text = this.props.text;
        const words = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
        const lines = text === '' ? 0 : text.split('\n').length;

        return (
            <div className="counter small mt-2">
                Character Count: <strong>{text.length}</strong> | Word Count: <strong>{words}</strong> | Line Count: <strong>{lines}</strong>
            </div>
        );
    }
}
