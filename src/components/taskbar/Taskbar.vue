<template>
    <div class="taskbar">
        <div class="taskbar-center">
            <div class="taskbar-icon start-btn" :class="{ active: isStartOpen }" @click="toggleStart" title="Start">
                <img src="https://img.icons8.com/fluency/96/windows-11.png" alt="Start" class="start-icon"
                    draggable="false" />
            </div>

            <div v-for="app in pinnedApps" :key="app.id" class="taskbar-icon"
                :class="{ open: isAppOpen(app.id), active: isAppActive(app.id) }" @click="handleAppClick(app.id)"
                :title="app.title">
                <img :src="app.icon" class="app-icon" draggable="false" />
                <div class="open-indicator" v-if="isAppOpen(app.id)"></div>
                <div class="active-indicator" v-if="isAppActive(app.id)"></div>
            </div>
        </div>

        <div class="system-tray">
            <div class="tray-icon">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M8.5 2.5l-6 6 1.5 1.5 4.5-4.5 4.5 4.5 1.5-1.5-6-6z" />
                </svg>
            </div>
            <div class="tray-icon">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path
                        d="M8 0C3.58 0 0 3.58 0 8s3.58 8 8 8 8-3.58 8-8-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z" />
                </svg>
            </div>
            <div class="tray-icon">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M10 2v12h-4v-12h4zm2 12v-8h-1v8h1zm-7 0v-6h-1v6h1z" />
                </svg>
            </div>
            <div class="clock">
                <div class="time">{{ time }}</div>
                <div class="date">{{ date }}</div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useWindowsStore } from '../../store/windows'
import { useDateFormat, useNow } from '@vueuse/core'

const props = defineProps({
    isStartOpen: Boolean
})

const emit = defineEmits(['toggleStart'])

const store = useWindowsStore()
const now = useNow()
const time = useDateFormat(now, 'HH:mm')
const date = useDateFormat(now, 'YYYY/MM/DD')

const pinnedApps = computed(() => store.apps) // For now just show all apps in taskbar

const isAppOpen = (id) => {
    return store.windows.some(w => w.appId === id)
}

const isAppActive = (id) => {
    return store.activeWindowId && store.windows.find(w => w.id === store.activeWindowId)?.appId === id
}

const toggleStart = () => {
    emit('toggleStart')
}

const handleAppClick = (id) => {
    const openWindow = store.windows.find(w => w.appId === id)
    if (openWindow) {
        if (store.activeWindowId === openWindow.id && !openWindow.isMinimized) {
            store.minimizeWindow(openWindow.id)
        } else {
            store.focusWindow(openWindow.id)
        }
    } else {
        store.openWindow(id)
    }
}
</script>

<style lang="scss" scoped>
.taskbar {
    width: 100%;
    height: 48px;
    background: var(--taskbar-bg);
    backdrop-filter: var(--glass-filter);
    display: flex;
    justify-content: center;
    align-items: center;
    position: absolute;
    bottom: 0;
    left: 0;
    z-index: 10000;
    border-top: 1px solid rgba(255, 255, 255, 0.05);
    box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05);
}

.taskbar-center {
    display: flex;
    gap: 6px;
    height: 100%;
    align-items: center;
    padding: 0 6px;
}

.taskbar-icon {
    width: 40px;
    height: 40px;
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    position: relative;
    transition: all 0.1s;

    &:hover {
        background: rgba(255, 255, 255, 0.1);
    }

    &:active {
        background: rgba(255, 255, 255, 0.05);
        transform: scale(0.95);
    }

    &.active {
        background: rgba(255, 255, 255, 0.08);
    }

    .start-icon {
        width: 24px;
        height: 24px;
        transition: transform 0.2s;
    }

    &:hover .start-icon {
        transform: scale(1.1);
    }

    .app-icon {
        width: 24px;
        height: 24px;
        transition: transform 0.2s;
    }

    &:hover .app-icon {
        transform: translateY(-2px);
    }
}

.open-indicator {
    position: absolute;
    bottom: 0;
    width: 6px;
    height: 3px;
    background: rgba(0, 0, 0, 0.4);
    border-radius: 2px;
    transition: width 0.2s;
}

.active-indicator {
    position: absolute;
    bottom: 0;
    width: 16px;
    height: 3px;
    background: var(--accent-color);
    border-radius: 2px;
    transition: width 0.2s;
}

.taskbar-icon:hover .open-indicator {
    width: 16px;
}

.system-tray {
    position: absolute;
    right: 0;
    height: 100%;
    display: flex;
    align-items: center;
    padding-right: 12px;
    gap: 8px;
    font-size: 12px;
}

.tray-icon {
    padding: 6px;
    border-radius: 4px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;

    &:hover {
        background: rgba(255, 255, 255, 0.1);
    }
}

.clock {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    justify-content: center;
    padding: 0 8px;
    height: 40px;
    border-radius: 4px;
    cursor: pointer;
    margin-left: 4px;

    &:hover {
        background: rgba(255, 255, 255, 0.1);
    }

    .time {
        font-size: 12px;
        font-weight: 500;
    }

    .date {
        font-size: 11px;
    }
}
</style>
