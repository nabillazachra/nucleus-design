export type ThemePreference='light'|'dark'|'system';
export function getPreference():ThemePreference;
export function getResolvedTheme():'light'|'dark';
export function setPreference(value:ThemePreference):void;
export function subscribeTheme(fn:()=>void):()=>void;
export function mountThemeSelector(root:HTMLElement|null):()=>void;
