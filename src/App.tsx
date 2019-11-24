import * as React from 'react';
import { hot } from 'react-hot-loader/root';

import Header from './components/Header';
import TextArea from './components/TextArea';
import Counter from './components/Counter';
import CaseButtons from './components/CaseButtons';
import Actions from './components/Actions';
import Footer from './components/Footer';
import { CaseName, converters } from './converters';
import { Theme, applyTheme, getCurrentTheme, watchSystemTheme } from './theme';
import Utils from './Utils';

interface Props {

}

interface State {
    text: string;
    theme: Theme;
}

class App extends React.Component<Props, State> {
    private readonly gradient = Utils.getRandomGradient();
    private readonly textArea = React.createRef<HTMLTextAreaElement>();
    private stopWatchingSystemTheme?: () => void;

    state: State = {
        text: '',
        theme: getCurrentTheme()
    };

    componentDidMount() {
        this.stopWatchingSystemTheme = watchSystemTheme(theme => {
            applyTheme(theme, false);
            this.setState({theme});
        });
    }

    componentWillUnmount() {
        if (this.stopWatchingSystemTheme) {
            this.stopWatchingSystemTheme();
        }
    }

    private toggleTheme = () => {
        const theme: Theme = this.state.theme === 'dark' ? 'light' : 'dark';
        applyTheme(theme, true);
        this.setState({theme});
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
                <Header theme={this.state.theme} onToggleTheme={this.toggleTheme}/>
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

export default hot(App);
