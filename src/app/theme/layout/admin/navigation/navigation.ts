export interface NavigationItem {
  id: string;
  title: string;
  type: 'item' | 'collapse' | 'group';
  translate?: string;
  icon?: string;
  hidden?: boolean;
  url?: string;
  classes?: string;
  exactMatch?: boolean;
  external?: boolean;
  target?: boolean;
  breadcrumbs?: boolean;
  roles?: string[]; // Ajoutez cette ligne

  children?: NavigationItem[];
}
export const NavigationItems: NavigationItem[] = [
  
  {
    id: 'article',
    title: 'Gestion des articles',
    type: 'group',
    icon: 'icon-group',
    roles: ['admin','redacteur','lecteur','editeur'],
    children: [
       {
        id: 'add-article',
        title: 'Add Article',
        type: 'item',
        url: '/article/add',
        classes: 'nav-item',
        roles: ['admin','redacteur','lecteur','editeur'],
        icon: 'feather icon-file-text',
      },
      {
        id: 'forms-element',
        title: 'List Article',
        type: 'item',
        url: '/article/list',
        classes: 'nav-item',
        roles: ['admin','redacteur','lecteur','editeur'],
        icon: 'feather icon-book',
      },
     
      
    ]
  },
  {
    id: 'user',
    title: 'Gestion des role',
    type: 'group',
    icon: 'icon-group',
    roles: ['admin'],
    children: [
       {
        id: 'role',
        title: 'List Role',
        type: 'item',
        url: '/user/list',
        classes: 'nav-item',
        roles: ['admin'],
        icon: 'feather icon-file-text',
      },
      
     
      
    ]
  }
 
];
