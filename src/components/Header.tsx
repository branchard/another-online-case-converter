import * as React from 'react';

interface Props {

}

export default class Header extends React.Component<Props> {
    render() {
        return (
            <header className="header">
                <div className="container">
                    <a className="logo" href="/"><span className="logo-mark">aA</span> Another Case Converter</a>
                    <p className="tagline mt-3 mb-0">The case converter for developers</p>
                </div>
            </header>
        );
    }
}
