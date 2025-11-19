import { defineStore } from 'pinia'
import edgeIcon from '../assets/edge.png'
import storeIcon from '../assets/store.png'

export const useWindowsStore = defineStore('windows', {
    state: () => ({
        windows: [],
        activeWindowId: null,
        zIndexCounter: 100,
        apps: [
            {
                id: 'edge',
                title: 'Microsoft Edge',
                icon: edgeIcon,
                component: 'EdgeBrowser'
            },
            {
                id: 'explorer',
                title: 'File Explorer',
                icon: 'https://img.icons8.com/color/96/folder-invoices--v1.png',
                component: 'FileExplorer'
            },
            {
                id: 'store',
                title: 'Microsoft Store',
                icon: storeIcon,
                component: 'Settings'
            },
            {
                id: 'calculator',
                title: 'Calculator',
                icon: 'https://img.icons8.com/color/96/calculator--v1.png',
                component: 'Calculator'
            },
            {
                id: 'notepad',
                title: 'Notepad',
                icon: 'https://img.icons8.com/color/96/notepad.png',
                component: 'Notepad'
            },
            {
                id: 'vscode',
                title: 'VS Code',
                icon: 'https://img.icons8.com/color/96/visual-studio-code-2019.png',
                component: 'VSCode'
            },
            {
                id: 'settings',
                title: 'Settings',
                icon: 'https://img.icons8.com/color/96/settings--v1.png',
                component: 'Settings'
            },
        ]
    }),

    actions: {
        openWindow(appId) {
            const app = this.apps.find(a => a.id === appId)
            if (!app) return

            const existing = this.windows.find(w => w.appId === appId)
            if (existing) {
                this.focusWindow(existing.id)
                if (existing.isMinimized) existing.isMinimized = false
                return
            }

            const id = Date.now().toString()
            const newWindow = {
                id,
                appId: app.id,
                title: app.title,
                icon: app.icon,
                component: app.component,
                isOpen: true,
                isMinimized: false,
                isMaximized: false,
                zIndex: ++this.zIndexCounter,
                x: 100 + (this.windows.length * 30),
                y: 50 + (this.windows.length * 30),
                width: 800,
                height: 600
            }

            this.windows.push(newWindow)
            this.activeWindowId = id
        },

        closeWindow(id) {
            const index = this.windows.findIndex(w => w.id === id)
            if (index !== -1) {
                this.windows.splice(index, 1)
                if (this.windows.length > 0) {
                    const top = this.windows.reduce((prev, current) => (prev.zIndex > current.zIndex) ? prev : current)
                    this.activeWindowId = top.id
                } else {
                    this.activeWindowId = null
                }
            }
        },

        minimizeWindow(id) {
            const window = this.windows.find(w => w.id === id)
            if (window) {
                window.isMinimized = true
                this.activeWindowId = null
            }
        },

        maximizeWindow(id) {
            const window = this.windows.find(w => w.id === id)
            if (window) {
                window.isMaximized = !window.isMaximized
                this.focusWindow(id)
            }
        },

        focusWindow(id) {
            const window = this.windows.find(w => w.id === id)
            if (window) {
                window.zIndex = ++this.zIndexCounter
                this.activeWindowId = id
                window.isMinimized = false
            }
        },

        updateWindowPosition(id, x, y) {
            const window = this.windows.find(w => w.id === id)
            if (window) {
                window.x = x
                window.y = y
            }
        },

        updateWindowSize(id, width, height) {
            const window = this.windows.find(w => w.id === id)
            if (window) {
                window.width = width
                window.height = height
            }
        }
    }
})
