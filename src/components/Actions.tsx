import * as React from 'react';

interface Props {
    onCopy: () => void;
    onClear: () => void;
}

interface State {
    copied: boolean;
}

export default class Actions extends React.Component<Props, State> {
    private timeout?: number;

    state: State = {
        copied: false
    };

    componentWillUnmount() {
        window.clearTimeout(this.timeout);
    }

    private copy = () => {
        this.props.onCopy();
        this.setState({copied: true});

        window.clearTimeout(this.timeout);
        this.timeout = window.setTimeout(() => this.setState({copied: false}), 1500);
    };

    render() {
        return (
            <div className="actions d-flex flex-wrap mt-4 pt-4">
                <button type="button" className="btn btn-primary rounded-pill mr-2" onClick={this.copy}>
                    {this.state.copied ? 'Copied!' : 'Copy to Clipboard'}
                </button>
                <button type="button" className="btn btn-ghost rounded-pill" onClick={this.props.onClear}>
                    Clear
                </button>
            </div>
        );
    }
}
