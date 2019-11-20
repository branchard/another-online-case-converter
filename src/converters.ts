export type Converter = (input: string) => string;

/**
 * Split an identifier or a phrase into lowercase words.
 * "parseHTTPResponse_code-2" -> ["parse", "http", "response", "code", "2"]
 */
export function splitWords(input: string): string[] {
    return input
        .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
        .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
        .split(/[^A-Za-z0-9]+/)
        .filter(word => word.length > 0)
        .map(word => word.toLowerCase());
}

function capitalize(word: string): string {
    return word.charAt(0).toUpperCase() + word.slice(1);
}

/** Apply a converter on each line, so a list of identifiers stays a list. */
function perLine(convert: (words: string[]) => string): Converter {
    return input => input
        .split('\n')
        .map(line => convert(splitWords(line)))
        .join('\n');
}

export const converters = {
    // Plain text
    lower: (input: string) => input.toLowerCase(),
    upper: (input: string) => input.toUpperCase(),
    title: (input: string) => input
        .toLowerCase()
        .replace(/(^|\s)(\S)/g, (_match, space: string, letter: string) => space + letter.toUpperCase()),
    sentence: (input: string) => input
        .toLowerCase()
        .replace(/(^\s*|[.!?]\s+)([a-z])/g, (_match, prefix: string, letter: string) => prefix + letter.toUpperCase()),

    // Developer cases
    camel: perLine(words => words.map((word, index) => index === 0 ? word : capitalize(word)).join('')),
    pascal: perLine(words => words.map(capitalize).join('')),
    snake: perLine(words => words.join('_')),
    screamingSnake: perLine(words => words.join('_').toUpperCase()),
    kebab: perLine(words => words.join('-')),
    cobol: perLine(words => words.join('-').toUpperCase()),
    dot: perLine(words => words.join('.'))
};

export type CaseName = keyof typeof converters;
