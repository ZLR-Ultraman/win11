<template>
    <div class="app-container">
        <div class="explorer-header">
            <button>New</button>
            <button>Copy</button>
            <button>Paste</button>
        </div>
        <div class="explorer-body">
            <div class="sidebar">
                <div>Desktop</div>
                <div>Downloads</div>
                <div>Documents</div>
                <div>This PC</div>
            </div>
            <div class="main-view">
                <div class="folder-item">📁 Windows</div>
                <div class="folder-item">📁 Users</div>
                <div class="folder-item">📁 Program Files</div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.app-container {
    height: 100%;
    display: flex;
    flex-direction: column;
}

.explorer-header {
    padding: 10px;
    background: #f9f9f9;
    border-bottom: 1px solid #e5e5e5;
    display: flex;
    gap: 10px;
}

.explorer-body {
    flex: 1;
    display: flex;
}

.sidebar {
    width: 200px;
    border-right: 1px solid #e5e5e5;
    padding: 10px;
}

.main-view {
    flex: 1;
    padding: 10px;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
    gap: 10px;
    align-content: start;
}

.folder-item {
    text-align: center;
    cursor: pointer;
}
</style>
