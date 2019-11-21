import * as React from 'react';

import Header from './components/Header';
import TextArea from './components/TextArea';
import Utils from './Utils';

interface Props {

}

export default class App extends React.Component<Props> {
    private readonly gradient = Utils.getRandomGradient();

    render() {
        const style = {'--brand-gradient': this.gradient} as React.CSSProperties;

        return (
            <div className="app" style={style}>
                <Header/>
                <TextArea/>
                <TextArea/>
            </div>
        );
    }
}
