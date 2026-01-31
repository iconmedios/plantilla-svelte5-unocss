import type { MenuItem } from '$lib/types';

export const navSidebar: MenuItem[] = [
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
	},
	{
		type: 'link',
		label: 'Reportes',
		href: '/reports',
		icon: 'lucide:file-text'
	}
];

export const bottomItems: MenuItem[] = [
	{
		type: 'divider'
	},
	{
		type: 'link',
		label: 'Configuración',
		href: '/app/config',
		icon: 'lucide:settings'
	},
	{
		type: 'link',
		label: 'Ayuda',
		href: '/help',
		icon: 'lucide:help-circle'
	}
];
