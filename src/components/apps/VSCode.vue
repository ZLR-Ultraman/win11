<template>
    <div class="app-container">
        <div class="sidebar"></div>
        <div class="editor">
            <code>console.log('Hello World');</code>
        </div>
    </div>
</template>
<style scoped>
.app-container {
    height: 100%;
    display: flex;
    background: #1e1e1e;
    color: #d4d4d4;
}

.sidebar {
    width: 50px;
    background: #333;
}

.editor {
    padding: 20px;
}
</style>
