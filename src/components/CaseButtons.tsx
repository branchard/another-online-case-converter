import * as React from 'react';

import { CaseName } from '../converters';

type Group = {
    title: string;
    code: boolean;
    cases: [CaseName, string][];
}

const groups: Group[] = [
    {
        title: 'Text',
        code: false,
        cases: [
            ['sentence', 'Sentence case'],
            ['lower', 'lower case'],
            ['upper', 'UPPER CASE'],
            ['title', 'Title Case']
        ]
    },
    {
        title: 'Code',
        code: true,
        cases: [
            ['camel', 'camelCase'],
            ['pascal', 'PascalCase'],
            ['snake', 'snake_case'],
            ['screamingSnake', 'SCREAMING_SNAKE_CASE'],
            ['kebab', 'kebab-case'],
            ['cobol', 'COBOL-CASE'],
            ['dot', 'dot.case']
        ]
    }
];

interface Props {
    onConvert: (name: CaseName) => void;
}

export default class CaseButtons extends React.Component<Props> {
    render() {
        return groups.map(group => (
            <React.Fragment key={group.title}>
                <h2 className="group-title text-uppercase mt-4 mb-2">{group.title}</h2>
                <div className="d-flex flex-wrap m-n1">
                    {group.cases.map(([name, label]) => (
                        <button
                            key={name}
                            type="button"
                            className={'btn btn-light rounded-pill m-1' + (group.code ? ' btn-code' : '')}
                            onClick={() => this.props.onConvert(name)}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </React.Fragment>
        ));
    }
}
