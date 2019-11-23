import * as React from 'react';

import Header from './components/Header';
import TextArea from './components/TextArea';
import Counter from './components/Counter';
import CaseButtons from './components/CaseButtons';
import Actions from './components/Actions';
import Footer from './components/Footer';
import { CaseName, converters } from './converters';
import Utils from './Utils';

interface Props {

}

interface State {
    text: string;
}

export default class App extends React.Component<Props, State> {
    private readonly gradient = Utils.getRandomGradient();
    private readonly textArea = React.createRef<HTMLTextAreaElement>();

    state: State = {
        text: ''
    };

    private changeText = (text: string) => {
        this.setState({text});
    };

    private convert = (name: CaseName) => {
        this.setState(state => ({text: converters[name](state.text)}));
    };

    private copy = () => {
        const textArea = this.textArea.current;

        if (textArea) {
            textArea.select();
            document.execCommand('copy');
        }
    };

    private clear = () => {
        this.setState({text: ''});

        if (this.textArea.current) {
            this.textArea.current.focus();
        }
    };

    render() {
        const style = {'--brand-gradient': this.gradient} as React.CSSProperties;

        return (
            <div className="app" style={style}>
                <Header/>
                <main className="container">
                    <div className="card card-overlap">
                        <div className="card-body p-4 p-md-5">
                            <TextArea value={this.state.text} onChange={this.changeText} textAreaRef={this.textArea}/>
                            <Counter text={this.state.text}/>
                            <CaseButtons onConvert={this.convert}/>
                            <Actions onCopy={this.copy} onClear={this.clear}/>
                        </div>
                    </div>
                </main>
                <Footer/>
            </div>
        );
    }
}
