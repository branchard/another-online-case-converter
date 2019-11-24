export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';
const DARK_QUERY = '(prefers-color-scheme: dark)';

function isTheme(value: unknown): value is Theme {
    return value === 'light' || value === 'dark';
}

function getStoredTheme(): Theme | null {
    try {
        const theme = localStorage.getItem(STORAGE_KEY);
        return isTheme(theme) ? theme : null;
    } catch (e) {
        return null;
    }
}

function getSystemTheme(): Theme {
    return window.matchMedia && window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light';
}

/** The theme applied by the inline script of index.html, before the first paint. */
export function getCurrentTheme(): Theme {
    const theme = document.documentElement.getAttribute('data-theme');
    return isTheme(theme) ? theme : getStoredTheme() || getSystemTheme();
}

export function applyTheme(theme: Theme, remember: boolean): void {
    document.documentElement.setAttribute('data-theme', theme);

    if (remember) {
        try {
            localStorage.setItem(STORAGE_KEY, theme);
        } catch (e) {
            // Private browsing: the choice just won't survive a reload.
        }
    }
}

/** Follow the OS theme, unless a theme was picked with the toggle. */
export function watchSystemTheme(onChange: (theme: Theme) => void): () => void {
    if (!window.matchMedia) {
        return () => undefined;
    }

    const query = window.matchMedia(DARK_QUERY);
    const listener = (event: MediaQueryListEvent) => {
        if (!getStoredTheme()) {
            onChange(event.matches ? 'dark' : 'light');
        }
    };

    // addEventListener isn't supported on MediaQueryList by Safari yet.
    query.addListener(listener);
    return () => query.removeListener(listener);
}
