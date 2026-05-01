import type { FileNode } from '@/types';

export const fileStructure: FileNode[] = [
  {
    name: 'portfolio',
    type: 'folder',
    path: '/portfolio',
    isOpen: true,
    icon: 'folder-root',
    children: [
      {
        name: 'home',
        type: 'folder',
        path: '/portfolio/home',
        isOpen: false,
        icon: 'folder',
        children: [
          {
            name: 'Index.tsx',
            type: 'file',
            path: '/portfolio/home/Index.tsx',
            language: 'tsx',
            icon: 'react'
          }
        ]
      },
      {
        name: 'about-me',
        type: 'folder',
        path: '/portfolio/about-me',
        isOpen: false,
        icon: 'folder',
        children: [
          {
            name: 'IshaanChauhan.tsx',
            type: 'file',
            path: '/portfolio/about-me/IshaanChauhan.tsx',
            language: 'tsx',
            icon: 'react'
          },
          {
            name: 'Resume.tsx',
            type: 'file',
            path: '/portfolio/about-me/Resume.tsx',
            language: 'tsx',
            icon: 'react'
          },
          {
            name: 'Projects.tsx',
            type: 'file',
            path: '/portfolio/about-me/Projects.tsx',
            language: 'tsx',
            icon: 'react'
          }
        ]
      },
      {
        name: 'contact-me',
        type: 'folder',
        path: '/portfolio/contact-me',
        isOpen: false,
        icon: 'folder',
        children: [
          {
            name: 'Details.tsx',
            type: 'file',
            path: '/portfolio/contact-me/Details.tsx',
            language: 'tsx',
            icon: 'react'
          },
          {
            name: 'ContactForm.tsx',
            type: 'file',
            path: '/portfolio/contact-me/ContactForm.tsx',
            language: 'tsx',
            icon: 'react'
          }
        ]
      },
      {
        name: 'help',
        type: 'folder',
        path: '/portfolio/help',
        isOpen: false,
        icon: 'folder',
        children: [
          {
            name: 'Commands.tsx',
            type: 'file',
            path: '/portfolio/help/Commands.tsx',
            language: 'tsx',
            icon: 'react'
          }
        ]
      },
      {
        name: 'games',
        type: 'folder',
        path: '/portfolio/games',
        isOpen: false,
        icon: 'folder',
        children: [
          {
            name: 'Chess.tsx',
            type: 'file',
            path: '/portfolio/games/Chess.tsx',
            language: 'tsx',
            icon: 'react'
          },
          {
            name: 'Dinosaur.tsx',
            type: 'file',
            path: '/portfolio/games/Dinosaur.tsx',
            language: 'tsx',
            icon: 'react'
          },
          {
            name: 'Bounce.tsx',
            type: 'file',
            path: '/portfolio/games/Bounce.tsx',
            language: 'tsx',
            icon: 'react'
          },
          {
            name: 'AimTrainer.tsx',
            type: 'file',
            path: '/portfolio/games/AimTrainer.tsx',
            language: 'tsx',
            icon: 'react'
          }
        ]
      }
    ]
  }
];

export const getFileByPath = (path: string, structure: FileNode[] = fileStructure): FileNode | null => {
  for (const node of structure) {
    if (node.path === path) return node;
    if (node.children) {
      const found = getFileByPath(path, node.children);
      if (found) return found;
    }
  }
  return null;
};

export const getAllFiles = (structure: FileNode[] = fileStructure): FileNode[] => {
  const files: FileNode[] = [];
  for (const node of structure) {
    if (node.type === 'file') files.push(node);
    if (node.children) files.push(...getAllFiles(node.children));
  }
  return files;
};
