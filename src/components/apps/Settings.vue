<template>
    <div class="settings-app">
        <!-- Sidebar -->
        <div class="sidebar">
            <div class="user-profile">
                <div class="avatar">
                    <img src="https://avatars.githubusercontent.com/u/1?v=4" alt="User" />
                </div>
                <div class="user-info">
                    <div class="name">Administrator</div>
                    <div class="email">admin@example.com</div>
                </div>
            </div>

            <div class="search-box">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path
                        d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z" />
                </svg>
                <input type="text" placeholder="查找设置" />
            </div>

            <div class="nav-menu">
                <div v-for="item in menuItems" :key="item.id" class="nav-item"
                    :class="{ active: activeTab === item.id }" @click="activeTab = item.id">
                    <div class="nav-icon" v-html="item.icon"></div>
                    <span>{{ item.label }}</span>
                    <div class="active-indicator" v-if="activeTab === item.id"></div>
                </div>
            </div>
        </div>

        <!-- Content -->
        <div class="content-area">
            <!-- Header -->
            <div class="content-header">
                <h2>{{ currentTitle }}</h2>
            </div>

            <!-- System / Display -->
            <div v-if="activeTab === 'system'" class="settings-page">
                <div class="hero-card">
                    <div class="computer-icon">💻</div>
                    <div class="hero-text">
                        <h3>Administrator 的电脑</h3>
                        <p>System Product Name</p>
                        <a href="#">重命名</a>
                    </div>
                </div>

                <div class="setting-group">
                    <div class="setting-item">
                        <div class="setting-icon">🖥️</div>
                        <div class="setting-details">
                            <h4>屏幕</h4>
                            <p>显示器、亮度、夜间模式、显示配置</p>
                        </div>
                        <div class="chevron">›</div>
                    </div>
                    <div class="setting-item">
                        <div class="setting-icon">🔊</div>
                        <div class="setting-details">
                            <h4>声音</h4>
                            <p>音量、输出、输入、声音设备</p>
                        </div>
                        <div class="chevron">›</div>
                    </div>
                    <div class="setting-item">
                        <div class="setting-icon">🔔</div>
                        <div class="setting-details">
                            <h4>通知</h4>
                            <p>来自应用和系统的提示、请勿打扰</p>
                        </div>
                        <div class="chevron">›</div>
                    </div>
                </div>
            </div>

            <!-- Personalization -->
            <div v-if="activeTab === 'personalization'" class="settings-page">
                <div class="preview-monitor">
                    <div class="monitor-screen">
                        <div class="bloom-bg"></div>
                        <div class="taskbar-preview"></div>
                    </div>
                </div>

                <h3>选择要应用的主题</h3>
                <div class="theme-grid">
                    <div class="theme-item active">
                        <div class="theme-preview bloom-light"></div>
                        <span>Windows (浅色)</span>
                    </div>
                    <div class="theme-item">
                        <div class="theme-preview bloom-dark"></div>
                        <span>Windows (深色)</span>
                    </div>
                    <div class="theme-item">
                        <div class="theme-preview glow"></div>
                        <span>发光</span>
                    </div>
                    <div class="theme-item">
                        <div class="theme-preview captured"></div>
                        <span>捕获的动作</span>
                    </div>
                </div>

                <h3>背景</h3>
                <div class="setting-card">
                    <div class="card-row">
                        <span>个性化设置你的背景</span>
                        <select>
                            <option>图片</option>
                            <option>纯色</option>
                            <option>幻灯片放映</option>
                            <option>Windows 聚焦</option>
                        </select>
                    </div>
                </div>
            </div>

            <!-- Accounts -->
            <div v-if="activeTab === 'accounts'" class="settings-page">
                <div class="hero-card">
                    <div class="avatar-large">
                        <img src="https://avatars.githubusercontent.com/u/1?v=4" alt="User" />
                    </div>
                    <div class="hero-text">
                        <h3>Administrator</h3>
                        <p>admin@example.com</p>
                        <p class="sub-text">管理员</p>
                    </div>
                </div>

                <div class="setting-group">
                    <div class="setting-item">
                        <div class="setting-details">
                            <h4>Windows 备份</h4>
                            <p>备份文件、应用、首选项以便在设备间还原</p>
                        </div>
                        <div class="chevron">›</div>
                    </div>
                </div>
            </div>

            <!-- Windows Update -->
            <div v-if="activeTab === 'update'" class="settings-page">
                <div class="update-hero">
                    <div class="update-status">
                        <div class="status-icon check">✓</div>
                        <div class="status-text">
                            <h3>你已是最新状态</h3>
                            <p>上次检查时间：今天，上午 10:42</p>
                        </div>
                    </div>
                    <button class="check-btn">检查更新</button>
                </div>

                <div class="setting-group">
                    <div class="setting-item">
                        <div class="setting-details">
                            <h4>暂停更新</h4>
                            <p>暂停 1 周</p>
                        </div>
                        <div class="chevron">›</div>
                    </div>
                    <div class="setting-item">
                        <div class="setting-details">
                            <h4>更新历史记录</h4>
                        </div>
                        <div class="chevron">›</div>
                    </div>
                </div>
            </div>

        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const activeTab = ref('system')

const menuItems = [
    { id: 'system', label: '系统', icon: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M0 2a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2zm2-1a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H2z"/><path d="M3.5 13.5a.5.5 0 0 1 .5-.5h8a.5.5 0 0 1 0 1h-8a.5.5 0 0 1-.5-.5z"/></svg>' },
    { id: 'bluetooth', label: '蓝牙和其他设备', icon: '<svg viewBox="0 0 16 16" fill="currentColor"><path fill-rule="evenodd" d="M8.5 1.866a1 1 0 0 1 1 0l4.5 2.5a1 1 0 0 1 0 1.732l-4.5 2.5a1 1 0 0 1-1 0v-5a1 1 0 0 1 1-.866l3.5 1.944-3.5 1.944V1.866zM8 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h.5a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2H8z"/></svg>' },
    { id: 'network', label: '网络和 Internet', icon: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm7.5-6.923c-.67.204-1.335.82-1.887 1.855A7.97 7.97 0 0 1 5.145 4H7.5V1.077zM4.09 4a9.267 9.267 0 0 1 .64-1.539 6.7 6.7 0 0 1 .597-.933A7.025 7.025 0 0 0 2.255 4H4.09zm-.582 3.5c.03-.877.138-1.718.312-2.5H1.674a6.958 6.958 0 0 0-.656 2.5h2.49zM4.847 5a12.5 12.5 0 0 0-.338 2.5H7.5V5H4.847zM8.5 5v2.5h2.99a12.495 12.495 0 0 0-.337-2.5H8.5zM4.51 8.5a12.5 12.5 0 0 0 .337 2.5H7.5V8.5H4.51zm3.99 0V11h2.653c.187-.765.306-1.608.338-2.5H8.5zM5.145 12c.138.592.325 1.052.561 1.39.568 1.035 1.218 1.65 1.794 1.853V12H5.145zm-1.055 0h-1.835a6.957 6.957 0 0 0 1.835 2.805A7.97 7.97 0 0 1 4.09 12zM8.5 15.243c.67-.204 1.335-.82 1.887-1.855.236-.338.423-.798.561-1.39H8.5v3.246zM11.91 11a9.267 9.267 0 0 1-.64 1.539 6.7 6.7 0 0 1-.597.933 7.025 7.025 0 0 0 1.835-2.472h-1.835zm.582-3.5a13.394 13.394 0 0 1-.312 2.5h2.144c.287-.774.469-1.614.469-2.5h-2.301zm.312-3.5c.174.782.282 1.623.312 2.5h2.301a6.958 6.958 0 0 0-.656-2.5H12.804zM11.153 5a12.495 12.495 0 0 0 .337-2.5H8.5V5h2.653z"/></svg>' },
    { id: 'personalization', label: '个性化', icon: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0zm0 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1z"/><path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z"/></svg>' },
    { id: 'apps', label: '应用', icon: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M1 2a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V2zm5 0a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V2zm5 0a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V7zm5 0a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V7zm5 0a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V7zM1 12a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1v-2zm5 0a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-2zm5 0a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-2z"/></svg>' },
    { id: 'accounts', label: '账户', icon: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"/><path fill-rule="evenodd" d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1z"/></svg>' },
    { id: 'time', label: '时间和语言', icon: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71V3.5z"/><path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zm7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0z"/></svg>' },
    { id: 'gaming', label: '游戏', icon: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M11.5 6.025a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0zM5 6.25a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0zM3.75 5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0zM5 3.75a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0zM11.5 10.5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0zM11.5 11.75a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0zM10.25 10.5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0zM12.75 10.5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0z"/><path d="M8.31 1.036a.5.5 0 0 0-.62 0L6.207 2.24A.5.5 0 0 1 5.9 2.36h-.9a.5.5 0 0 0-.5.5v1.14a.5.5 0 0 1-.12.32L3.24 5.46a.5.5 0 0 0 0 .62l1.14 1.14a.5.5 0 0 1 .12.32v1.14a.5.5 0 0 0 .5.5h.9a.5.5 0 0 1 .31.12l1.483 1.204a.5.5 0 0 0 .62 0l1.483-1.204a.5.5 0 0 1 .31-.12h.9a.5.5 0 0 0 .5-.5v-1.14a.5.5 0 0 1 .12-.32l1.14-1.14a.5.5 0 0 0 0-.62l-1.14-1.14a.5.5 0 0 1-.12-.32V2.86a.5.5 0 0 0-.5-.5h-.9a.5.5 0 0 1-.31-.12L8.31 1.036z"/></svg>' },
    { id: 'accessibility', label: '辅助功能', icon: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0zm0 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1z"/><path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z"/></svg>' },
    { id: 'privacy', label: '隐私和安全性', icon: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2zm3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/></svg>' },
    { id: 'update', label: 'Windows 更新', icon: '<svg viewBox="0 0 16 16" fill="currentColor"><path fill-rule="evenodd" d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2v1z"/><path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466z"/></svg>' },
]

const currentTitle = computed(() => {
    const item = menuItems.find(i => i.id === activeTab.value)
    return item ? item.label : '设置'
})
</script>

<style scoped lang="scss">
.settings-app {
    display: flex;
    height: 100%;
    width: 100%;
    background: #f3f3f3;
    color: #000;
    font-family: 'Segoe UI Variable', sans-serif;
}

.sidebar {
    width: 300px;
    background: #f0f0f0;
    display: flex;
    flex-direction: column;
    padding: 20px 10px;
    border-right: 1px solid #e5e5e5;
}

.user-profile {
    display: flex;
    align-items: center;
    padding: 10px;
    margin-bottom: 15px;

    .avatar {
        width: 60px;
        height: 60px;
        border-radius: 50%;
        overflow: hidden;
        margin-right: 15px;

        img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
    }

    .user-info {
        .name {
            font-weight: 600;
            font-size: 14px;
        }

        .email {
            font-size: 12px;
            color: #666;
        }
    }
}

.search-box {
    position: relative;
    margin-bottom: 20px;
    padding: 0 10px;

    svg {
        position: absolute;
        left: 20px;
        top: 50%;
        transform: translateY(-50%);
        color: #666;
    }

    input {
        width: 100%;
        padding: 8px 10px 8px 35px;
        border: 1px solid #d1d1d1;
        border-radius: 4px;
        background: white;
        font-size: 14px;
        outline: none;

        &:focus {
            border-color: #0067c0;
            border-bottom-width: 2px;
        }
    }
}

.nav-menu {
    flex: 1;
    overflow-y: auto;
}

.nav-item {
    display: flex;
    align-items: center;
    padding: 10px 15px;
    margin-bottom: 2px;
    border-radius: 4px;
    cursor: pointer;
    position: relative;
    font-size: 14px;

    &:hover {
        background: #e5e5e5;
    }

    &.active {
        background: #e5e5e5;

        .active-indicator {
            position: absolute;
            left: 0;
            top: 50%;
            transform: translateY(-50%);
            height: 16px;
            width: 3px;
            background: #0067c0;
            border-radius: 2px;
        }
    }

    .nav-icon {
        width: 16px;
        height: 16px;
        margin-right: 15px;
        color: #000;

        svg {
            width: 100%;
            height: 100%;
        }
    }
}

.content-area {
    flex: 1;
    padding: 20px 40px;
    overflow-y: auto;
    background: #f9f9f9;
}

.content-header {
    margin-bottom: 30px;

    h2 {
        font-size: 28px;
        font-weight: 600;
    }
}

.hero-card {
    display: flex;
    align-items: center;
    background: white;
    padding: 20px;
    border-radius: 4px;
    border: 1px solid #e5e5e5;
    margin-bottom: 20px;

    .computer-icon,
    .avatar-large {
        width: 64px;
        height: 64px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 32px;
        margin-right: 20px;
    }

    .avatar-large img {
        width: 100%;
        height: 100%;
        border-radius: 50%;
    }

    .hero-text {
        h3 {
            font-size: 18px;
            margin: 0 0 5px 0;
        }

        p {
            margin: 0;
            color: #666;
            font-size: 13px;
        }

        a {
            color: #0067c0;
            text-decoration: none;
            font-size: 13px;
            margin-top: 5px;
            display: inline-block;

            &:hover {
                text-decoration: underline;
            }
        }
    }
}

.setting-group {
    background: white;
    border-radius: 4px;
    border: 1px solid #e5e5e5;
    overflow: hidden;
    margin-bottom: 20px;
}

.setting-item {
    display: flex;
    align-items: center;
    padding: 15px 20px;
    border-bottom: 1px solid #f0f0f0;
    cursor: pointer;

    &:last-child {
        border-bottom: none;
    }

    &:hover {
        background: #fcfcfc;
    }

    .setting-icon {
        width: 24px;
        height: 24px;
        font-size: 18px;
        margin-right: 15px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .setting-details {
        flex: 1;

        h4 {
            margin: 0 0 2px 0;
            font-size: 14px;
            font-weight: 400;
        }

        p {
            margin: 0;
            font-size: 12px;
            color: #666;
        }
    }

    .chevron {
        color: #666;
        font-size: 18px;
    }
}

.preview-monitor {
    display: flex;
    justify-content: center;
    margin-bottom: 30px;

    .monitor-screen {
        width: 300px;
        height: 200px;
        background: #333;
        border-radius: 8px;
        border: 10px solid #222;
        border-bottom-width: 20px;
        position: relative;
        overflow: hidden;

        .bloom-bg {
            width: 100%;
            height: 100%;
            background: radial-gradient(circle at 50% 90%, #005a9e 0%, #004275 40%, #002b4d 100%);
        }

        .taskbar-preview {
            position: absolute;
            bottom: 0;
            left: 0;
            width: 100%;
            height: 15px;
            background: rgba(255, 255, 255, 0.8);
        }
    }
}

.theme-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
    gap: 15px;
    margin-bottom: 30px;

    .theme-item {
        cursor: pointer;

        .theme-preview {
            width: 100%;
            height: 70px;
            border-radius: 4px;
            margin-bottom: 5px;
            border: 2px solid transparent;

            &.bloom-light {
                background: #e0e0e0;
            }

            &.bloom-dark {
                background: #222;
            }

            &.glow {
                background: linear-gradient(45deg, #ff00cc, #333399);
            }

            &.captured {
                background: url('https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=200');
                background-size: cover;
            }
        }

        &.active .theme-preview {
            border-color: #0067c0;
        }

        span {
            font-size: 12px;
        }
    }
}

.setting-card {
    background: white;
    padding: 15px;
    border-radius: 4px;
    border: 1px solid #e5e5e5;

    .card-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 14px;

        select {
            padding: 5px 10px;
            border-radius: 4px;
            border: 1px solid #ccc;
            width: 150px;
        }
    }
}

.update-hero {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30px;

    .update-status {
        display: flex;
        align-items: center;

        .status-icon {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: #107c10;
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 20px;
            margin-right: 15px;
        }

        .status-text {
            h3 {
                margin: 0 0 5px 0;
                font-size: 18px;
            }

            p {
                margin: 0;
                color: #666;
                font-size: 13px;
            }
        }
    }

    .check-btn {
        background: #0067c0;
        color: white;
        border: none;
        padding: 8px 20px;
        border-radius: 4px;
        cursor: pointer;
        font-size: 14px;

        &:hover {
            background: #005a9e;
        }
    }
}
</style>
