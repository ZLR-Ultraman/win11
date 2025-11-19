<template>
    <div class="desktop" :style="{ backgroundImage: `url(${wallpaper})` }" @click.self="deselectAll">
        <div class="desktop-icons">
            <div v-for="app in desktopApps" :key="app.id" class="desktop-icon" @dblclick="openApp(app.id)">
                <img :src="app.icon" class="icon-img" draggable="false" />
                <span class="icon-label">{{ app.title }}</span>
            </div>
        </div>

        <div class="windows-container">
            <WindowItem v-for="window in store.windows" :key="window.id" :window="window" />
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useWindowsStore } from '../../store/windows'
import WindowItem from '../window/WindowItem.vue'
import wallpaper from '../../assets/desktop.png'

const store = useWindowsStore()

// Get specific apps for desktop
const desktopApps = computed(() => {
    return store.apps.filter(app => ['edge', 'explorer', 'store', 'vscode'].includes(app.id))
})

const openApp = (id) => {
    store.openWindow(id)
}

const deselectAll = () => {
    // Logic to deselect icons
}
</script>

<style lang="scss" scoped>
.desktop {
    width: 100%;
    height: 100%;
    background-size: cover;
    background-position: center;
    position: relative;
    overflow: hidden;
}

.desktop-icons {
    position: absolute;
    top: 10px;
    left: 10px;
    display: flex;
    flex-direction: column;
    gap: 2px;
    z-index: 10;
    height: calc(100% - 60px);
    flex-wrap: wrap;
}

.desktop-icon {
    width: 76px;
    height: 86px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    border: 1px solid transparent;
    border-radius: 2px;
    cursor: default;
    color: white;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.6);
    padding: 5px 0;
    transition: background 0.1s;

    &:hover {
        background-color: rgba(255, 255, 255, 0.1);
        border-color: rgba(255, 255, 255, 0.1);
    }

    &.selected {
        background-color: rgba(255, 255, 255, 0.2);
        border-color: rgba(255, 255, 255, 0.3);
    }
}

.icon-img {
    width: 42px;
    height: 42px;
    margin-bottom: 4px;
    object-fit: contain;
    filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
}

.icon-label {
    font-size: 11px;
    text-align: center;
    line-height: 1.3;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    width: 100%;
    padding: 0 4px;
}

.windows-container {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: calc(100% - 48px);
    pointer-events: none;
}
</style>
