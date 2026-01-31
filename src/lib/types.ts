/**
 * Tipos para el sistema de navegación
 */

export type MenuItemType = 'link' | 'section' | 'divider';

export interface MenuItem {
	/** Tipo de elemento del menú */
	type?: MenuItemType;
	
	/** Etiqueta visible del item */
	label?: string;
	
	/** Ruta de navegación (solo para type: 'link') */
	href?: string;
	
	/** Nombre del icono de Iconify */
	icon?: string;
	
	/** Subitems del menú (solo para type: 'link' sin href) */
	items?: MenuItem[];
}

export interface SidebarProps {
	/** Estado de apertura del sidebar (móvil) */
	isOpen: boolean;
	
	/** Callback para toggle del sidebar */
	onToggle: () => void;
	
	/** Items principales del menú */
	menuItems: MenuItem[];
	
	/** Items de la sección inferior (opcional) */
	bottomItems?: MenuItem[];
	
	/** Snippet personalizado para el logo */
	logo?: any; // Svelte Snippet type
	
	/** Snippet personalizado para el perfil de usuario */
	userProfile?: any; // Svelte Snippet type
	
	/** Ruta activa actual para highlighting */
	activePath: string;
	
	/** Clases CSS adicionales */
	class?: string;
}

export interface NavigationRailProps {
	/** Items principales del menú */
	menuItems: MenuItem[];
	
	/** Items de la sección inferior (opcional) */
	bottomItems?: MenuItem[];
	
	/** Snippet personalizado para el logo */
	logo?: any; // Svelte Snippet type
	
	/** Snippet personalizado para el perfil de usuario */
	userProfile?: any; // Svelte Snippet type
	
	/** Ruta activa actual para highlighting */
	activePath: string;
}

export interface HeaderProps {
	/** Callback para toggle del sidebar móvil */
	onToggleSidebar: () => void;
	
	/** Callback para cambiar tipo de sidebar (opcional) */
	onToggleSidebarType?: () => void;
	
	/** Tipo actual de sidebar */
	sidebarType?: 'full' | 'rail';
	
	/** Título del header (opcional) */
	title?: string;
	
	/** Snippet para acciones personalizadas */
	actions?: any; // Svelte Snippet type
	
	/** Snippet para menú de usuario personalizado */
	userMenu?: any; // Svelte Snippet type
}

export interface FooterProps {
	/** Contenido personalizado del footer */
	children?: any; // Svelte Snippet type
}

