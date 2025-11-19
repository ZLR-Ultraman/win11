<template>
    <div class="start-menu" @click.stop>
        <div class="search-container">
            <div class="search-input-wrapper">
                <span class="search-icon">🔎</span>
                <input type="text" placeholder="在这里输入以搜索" />
            </div>
        </div>

        <div class="pinned-section">
            <div class="section-header">
                <span class="section-title">已固定</span>
                <button class="all-apps-btn">所有应用 ›</button>
            </div>
            <div class="pinned-grid">
                <div v-for="app in store.apps" :key="app.id" class="pinned-app" @click="openApp(app.id)">
                    <img :src="app.icon" class="app-icon" draggable="false" />
                    <span>{{ app.title }}</span>
                </div>
            </div>
        </div>

        <div class="recommended-section">
            <div class="section-header">
                <span class="section-title">推荐的项目</span>
                <button class="more-btn">更多 ›</button>
            </div>
            <div class="recommended-list">
                <div class="recommended-item">
                    <div class="file-icon">📄</div>
                    <div class="file-info">
                        <div class="file-name">项目计划.docx</div>
                        <div class="file-time">2小时前</div>
                    </div>
                </div>
                <div class="recommended-item">
                    <div class="file-icon">🖼️</div>
                    <div class="file-info">
                        <div class="file-name">设计草图.png</div>
                        <div class="file-time">昨天</div>
                    </div>
                </div>
            </div>
        </div>

        <div class="user-section">
            <div class="user-profile">
                <div class="avatar">
                    <img src="https://img.icons8.com/color/48/user-male-circle--v1.png" alt="User" />
                </div>
                <span class="username">Administrator</span>
            </div>
            <div class="power-btn" title="Power">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M18.36 6.64a9 9 0 1 1-12.73 0"></path>
                    <line x1="12" y1="2" x2="12" y2="12"></line>
                </svg>
            </div>
        </div>
    </div>
</template>

<script setup>
import { useWindowsStore } from '../../store/windows'

const store = useWindowsStore()
const emit = defineEmits(['close'])

const openApp = (id) => {
    store.openWindow(id)
    emit('close')
}
</script>

<style lang="scss" scoped>
.start-menu {
    position: absolute;
    bottom: 60px;
    left: 50%;
    transform: translateX(-50%);
    width: 640px;
    height: 720px;
    background: var(--start-menu-bg);
    backdrop-filter: var(--glass-filter);
    border-radius: 8px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    box-shadow: var(--shadow-lg);
    display: flex;
    flex-direction: column;
    padding: 36px 36px 24px 36px;
    z-index: 10000;
    animation: slideUp 0.25s cubic-bezier(0.1, 0.9, 0.2, 1);
    color: var(--text-color);
}

@keyframes slideUp {
    from {
        transform: translate(-50%, 40px);
        opacity: 0;
    }

    to {
        transform: translate(-50%, 0);
        opacity: 1;
    }
}

.search-container {
    margin-bottom: 30px;
}

.search-input-wrapper {
    position: relative;
    width: 100%;
    background: rgba(255, 255, 255, 0.7);
    border-radius: 4px;
    border-bottom: 2px solid var(--accent-color);
    display: flex;
    align-items: center;
    padding: 8px 12px;

    .search-icon {
        margin-right: 10px;
        font-size: 14px;
        opacity: 0.6;
    }

    input {
        border: none;
        background: transparent;
        width: 100%;
        outline: none;
        font-family: inherit;
        font-size: 14px;
    }
}

.section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
    padding: 0 16px;
}

.section-title {
    font-weight: 600;
    font-size: 14px;
}

.all-apps-btn,
.more-btn {
    background: none;
    border: none;
    font-size: 12px;
    padding: 4px 8px;
    border-radius: 4px;
    cursor: pointer;
    color: inherit;
    opacity: 0.8;

    &:hover {
        background: rgba(0, 0, 0, 0.05);
    }
}

.pinned-section {
    margin-bottom: 30px;
}

.pinned-grid {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    row-gap: 24px;
    padding: 0 10px;
}

.pinned-app {
    display: flex;
    flex-direction: column;
    align-items: center;
    cursor: pointer;
    padding: 10px;
    border-radius: 4px;
    transition: background 0.1s;

    &:hover {
        background: rgba(255, 255, 255, 0.4);
    }

    &:active {
        transform: scale(0.98);
    }

    .app-icon {
        width: 32px;
        height: 32px;
        margin-bottom: 8px;
        filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
    }

    span {
        font-size: 11px;
        text-align: center;
        width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
}

.recommended-section {
    flex: 1;
}

.recommended-list {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    padding: 0 16px;
}

.recommended-item {
    display: flex;
    align-items: center;
    padding: 8px;
    border-radius: 4px;
    cursor: pointer;

    &:hover {
        background: rgba(255, 255, 255, 0.4);
    }

    .file-icon {
        font-size: 24px;
        margin-right: 12px;
    }

    .file-info {
        display: flex;
        flex-direction: column;

        .file-name {
            font-size: 12px;
            font-weight: 500;
        }

        .file-time {
            font-size: 11px;
            opacity: 0.6;
        }
    }
}

.user-section {
    margin-top: auto;
    padding: 16px 48px;
    margin-left: -36px;
    margin-right: -36px;
    margin-bottom: -24px;
    background: rgba(0, 0, 0, 0.03);
    border-top: 1px solid rgba(0, 0, 0, 0.05);
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-radius: 0 0 8px 8px;
}

.user-profile {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 4px 8px;
    border-radius: 4px;
    cursor: pointer;

    &:hover {
        background: rgba(255, 255, 255, 0.3);
    }

    .avatar img {
        width: 32px;
        height: 32px;
        border-radius: 50%;
    }

    .username {
        font-size: 12px;
        font-weight: 500;
    }
}

.power-btn {
    cursor: pointer;
    padding: 8px;
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;

    &:hover {
        background: rgba(255, 255, 255, 0.3);
    }
}
</style>
