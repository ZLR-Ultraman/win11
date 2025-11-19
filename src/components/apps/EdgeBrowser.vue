<template>
    <div class="app-container">
        <div class="browser-toolbar">
            <input type="text" value="https://www.google.com" readonly />
        </div>
        <iframe src="https://www.bing.com" frameborder="0" class="browser-frame"></iframe>
    </div>
</template>

<style scoped>
.app-container {
    display: flex;
    flex-direction: column;
    height: 100%;
}

.browser-toolbar {
    padding: 8px;
    background: #f3f3f3;
    border-bottom: 1px solid #e5e5e5;
}

.browser-toolbar input {
    width: 100%;
    padding: 5px 10px;
    border-radius: 20px;
    border: 1px solid #ccc;
}

.browser-frame {
    flex: 1;
    width: 100%;
}
</style>
