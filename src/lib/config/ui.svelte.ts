export type SidebarTheme = 'default' | 'neutral-800' | 'primary' | 'accent-600';

class UIConfig {
	sidebarTheme = $state<SidebarTheme>('default');

	constructor() {
		// Intentar cargar desde localStorage si estamos en el navegador
		if (typeof window !== 'undefined') {
			const saved = localStorage.getItem('sidebarTheme') as SidebarTheme;
			if (saved) {
				this.sidebarTheme = saved;
			}
		}
	}

	setSidebarTheme(theme: SidebarTheme) {
		this.sidebarTheme = theme;
		if (typeof window !== 'undefined') {
			localStorage.setItem('sidebarTheme', theme);
		}
	}
}

export const uiConfig = new UIConfig();
