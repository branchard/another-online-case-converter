import * as React from 'react';

import { Theme } from '../theme';

interface Props {
    theme: Theme;
    onToggleTheme: () => void;
}

export default class Header extends React.Component<Props> {
    render() {
        const isDark = this.props.theme === 'dark';

        return (
            <header className="header">
                <div className="container d-flex justify-content-between align-items-start">
                    <div>
                        <a className="logo" href="/"><span className="logo-mark">aA</span> Another Case Converter</a>
                        <p className="tagline mt-3 mb-0">The case converter for developers</p>
                    </div>
                    <button type="button" className="btn theme-toggle rounded-pill" onClick={this.props.onToggleTheme}>
                        {isDark ? '☀ Light mode' : '☾ Dark mode'}
                    </button>
                </div>
            </header>
        );
    }
}
