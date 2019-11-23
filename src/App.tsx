import * as React from 'react';

import Header from './components/Header';
import TextArea from './components/TextArea';
import Counter from './components/Counter';
import CaseButtons from './components/CaseButtons';
import { CaseName, converters } from './converters';
import Utils from './Utils';

interface Props {

}

interface State {
    text: string;
}

export default class App extends React.Component<Props, State> {
    private readonly gradient = Utils.getRandomGradient();

    state: State = {
        text: ''
    };

    private changeText = (text: string) => {
        this.setState({text});
    };

    private convert = (name: CaseName) => {
        this.setState(state => ({text: converters[name](state.text)}));
    };

    render() {
        const style = {'--brand-gradient': this.gradient} as React.CSSProperties;

        return (
            <div className="app" style={style}>
                <Header/>
                <main className="container">
                    <div className="card card-overlap">
                        <div className="card-body p-4 p-md-5">
                            <TextArea value={this.state.text} onChange={this.changeText}/>
                            <Counter text={this.state.text}/>
                            <CaseButtons onConvert={this.convert}/>
                        </div>
                    </div>
                </main>
            </div>
        );
    }
}
