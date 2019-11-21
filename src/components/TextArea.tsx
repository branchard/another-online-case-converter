import * as React from 'react';

interface Props {
    value: string;
    onChange: (value: string) => void;
}

export default class TextArea extends React.Component<Props> {
    private handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
        this.props.onChange(event.target.value);
    };

    render() {
        return (
            <textarea
                className="form-control editor"
                spellCheck={false}
                placeholder="Type or paste your content here..."
                value={this.props.value}
                onChange={this.handleChange}
            />
        );
    }
}
