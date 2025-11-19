<template>
    <div class="window-frame" :class="{ minimized: window.isMinimized, maximized: window.isMaximized }" :style="{
        zIndex: window.zIndex,
        left: window.isMaximized ? '0px' : window.x + 'px',
        top: window.isMaximized ? '0px' : window.y + 'px',
        width: window.isMaximized ? '100%' : window.width + 'px',
        height: window.isMaximized ? '100%' : window.height + 'px'
    }" @mousedown="focusWindow">
        <div class="title-bar" @dblclick="toggleMaximize" @mousedown="startDrag">
            <div class="title-content">
                <img :src="window.icon" class="app-icon" draggable="false" />
                <span>{{ window.title }}</span>
            </div>
            <div class="window-controls">
                <button class="control-btn minimize" @click.stop="minimize">
                    <svg width="10" height="1" viewBox="0 0 10 1">
                        <rect width="10" height="1" fill="currentColor" />
                    </svg>
                </button>
                <button class="control-btn maximize" @click.stop="toggleMaximize">
                    <svg v-if="!window.isMaximized" width="10" height="10" viewBox="0 0 10 10" fill="none"
                        stroke="currentColor" stroke-width="1">
                        <rect x="0.5" y="0.5" width="9" height="9" />
                    </svg>
                    <svg v-else width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor"
                        stroke-width="1">
                        <rect x="2.5" y="0.5" width="7" height="7" />
                        <path d="M0.5 9.5V2.5H7.5" />
                    </svg>
                </button>
                <button class="control-btn close" @click.stop="close">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1">
                        <path d="M0.5 0.5L9.5 9.5M9.5 0.5L0.5 9.5" />
                    </svg>
                </button>
            </div>
        </div>

        <div class="window-content">
            <component :is="componentLoader" />
        </div>

        <!-- Resize Handles (only when not maximized) -->
        <div v-if="!window.isMaximized" class="resize-handle right" @mousedown.stop="startResize($event, 'right')">
        </div>
        <div v-if="!window.isMaximized" class="resize-handle bottom" @mousedown.stop="startResize($event, 'bottom')">
        </div>
        <div v-if="!window.isMaximized" class="resize-handle corner" @mousedown.stop="startResize($event, 'corner')">
        </div>
    </div>
</template>

<script setup>
import { computed, defineAsyncComponent } from 'vue'
import { useWindowsStore } from '../../store/windows'
import { useDraggable } from '@vueuse/core'

const props = defineProps({
    window: Object
})

const store = useWindowsStore()

// Dynamic component loading
const componentLoader = computed(() => {
    switch (props.window.component) {
        case 'EdgeBrowser': return defineAsyncComponent(() => import('../apps/EdgeBrowser.vue'))
        case 'FileExplorer': return defineAsyncComponent(() => import('../apps/FileExplorer.vue'))
        case 'Calculator': return defineAsyncComponent(() => import('../apps/Calculator.vue'))
        case 'Notepad': return defineAsyncComponent(() => import('../apps/Notepad.vue'))
        case 'Settings': return defineAsyncComponent(() => import('../apps/Settings.vue'))
        case 'VSCode': return defineAsyncComponent(() => import('../apps/VSCode.vue'))
        default: return null
    }
})

const focusWindow = () => {
    store.focusWindow(props.window.id)
}

const minimize = () => {
    store.minimizeWindow(props.window.id)
}

const toggleMaximize = () => {
    store.maximizeWindow(props.window.id)
}

const close = () => {
    store.closeWindow(props.window.id)
}

// Dragging logic
const startDrag = (e) => {
    if (props.window.isMaximized) return

    const startX = e.clientX
    const startY = e.clientY
    const initialLeft = props.window.x
    const initialTop = props.window.y

    const onMouseMove = (e) => {
        const dx = e.clientX - startX
        const dy = e.clientY - startY
        store.updateWindowPosition(props.window.id, initialLeft + dx, initialTop + dy)
    }

    const onMouseUp = () => {
        document.removeEventListener('mousemove', onMouseMove)
        document.removeEventListener('mouseup', onMouseUp)
    }

    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseup', onMouseUp)
}

// Resize logic
const startResize = (e, direction) => {
    const startX = e.clientX
    const startY = e.clientY
    const startWidth = props.window.width
    const startHeight = props.window.height

    const onMouseMove = (e) => {
        let newWidth = startWidth
        let newHeight = startHeight

        if (direction === 'right' || direction === 'corner') {
            newWidth = startWidth + (e.clientX - startX)
        }

        if (direction === 'bottom' || direction === 'corner') {
            newHeight = startHeight + (e.clientY - startY)
        }

        // Minimum size constraints
        if (newWidth < 300) newWidth = 300
        if (newHeight < 200) newHeight = 200

        store.updateWindowSize(props.window.id, newWidth, newHeight)
    }

    const onMouseUp = () => {
        document.removeEventListener('mousemove', onMouseMove)
        document.removeEventListener('mouseup', onMouseUp)
    }

    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseup', onMouseUp)
}
</script>

<style lang="scss" scoped>
.window-frame {
    position: absolute;
    background: var(--window-bg);
    border-radius: 8px;
    box-shadow: var(--shadow-lg);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    pointer-events: auto;
    transition: width 0.2s, height 0.2s, transform 0.2s, opacity 0.2s;
    border: 1px solid var(--border-color);

    &.minimized {
        transform: scale(0.7) translateY(100vh);
        opacity: 0;
        pointer-events: none;
    }

    &.maximized {
        border-radius: 0;
        border: none;
    }
}

.title-bar {
    height: 32px;
    background: #f3f3f3;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-left: 12px;
    user-select: none;
}

.title-content {
    display: flex;
    align-items: center;
    font-size: 12px;

    .app-icon {
        width: 16px;
        height: 16px;
        margin-right: 10px;
    }
}

.window-controls {
    display: flex;
    height: 100%;

    .control-btn {
        width: 46px;
        height: 100%;
        border: none;
        background: transparent;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        color: #000;

        &:hover {
            background: #e5e5e5;
        }

        &.close:hover {
            background: #e81123;
            color: white;
        }
    }
}

.window-content {
    flex: 1;
    background: white;
    position: relative;
    overflow: hidden;
}

.resize-handle {
    position: absolute;
    background: transparent;
    z-index: 10;

    &.right {
        top: 0;
        right: 0;
        width: 4px;
        height: 100%;
        cursor: ew-resize;
    }

    &.bottom {
        bottom: 0;
        left: 0;
        width: 100%;
        height: 4px;
        cursor: ns-resize;
    }

    &.corner {
        bottom: 0;
        right: 0;
        width: 10px;
        height: 10px;
        cursor: nwse-resize;
    }
}
</style>
