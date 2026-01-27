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

/**
 * Ejemplos de configuración de menú
 */

export const exampleMenuItems: MenuItem[] = [
	{
		type: 'section',
		label: 'Principal'
	},
	{
		type: 'link',
		label: 'Dashboard',
		href: '/dashboard',
		icon: 'lucide:layout-dashboard'
	},
	{
		type: 'link',
		label: 'Analytics',
		href: '/analytics',
		icon: 'lucide:bar-chart-3'
	},
	{
		type: 'divider'
	},
	{
		type: 'section',
		label: 'Gestión'
	},
	{
		type: 'link',
		label: 'Usuarios',
		icon: 'lucide:users',
		items: [
			{
				type: 'link',
				label: 'Lista de usuarios',
				href: '/users/list',
				icon: 'lucide:list'
			},
			{
				type: 'link',
				label: 'Crear usuario',
				href: '/users/create',
				icon: 'lucide:user-plus'
			},
			{
				type: 'divider'
			},
			{
				type: 'link',
				label: 'Roles y permisos',
				href: '/users/roles',
				icon: 'lucide:shield'
			}
		]
	},
	{
		type: 'link',
		label: 'Productos',
		icon: 'lucide:package',
		items: [
			{
				type: 'link',
				label: 'Catálogo',
				href: '/products/catalog',
				icon: 'lucide:grid-3x3'
			},
			{
				type: 'link',
				label: 'Inventario',
				href: '/products/inventory',
				icon: 'lucide:clipboard-list'
			},
			{
				type: 'link',
				label: 'Categorías',
				href: '/products/categories',
				icon: 'lucide:folder'
			}
		]
	}
];

export const exampleBottomItems: MenuItem[] = [
	{
		type: 'divider'
	},
	{
		type: 'link',
		label: 'Configuración',
		href: '/settings',
		icon: 'lucide:settings'
	},
	{
		type: 'link',
		label: 'Ayuda',
		href: '/help',
		icon: 'lucide:help-circle'
	}
];