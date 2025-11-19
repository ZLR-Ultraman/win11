<template>
    <div class="boot-screen" v-if="visible">
        <div class="logo">
            <div class="square"></div>
            <div class="square"></div>
            <div class="square"></div>
            <div class="square"></div>
        </div>
        <div class="spinner">
            <div class="circle"></div>
            <div class="circle"></div>
            <div class="circle"></div>
            <div class="circle"></div>
            <div class="circle"></div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const visible = ref(true)

onMounted(() => {
    setTimeout(() => {
        visible.value = false
    }, 3000)
})
</script>

<style lang="scss" scoped>
.boot-screen {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: black;
    color: white;
    z-index: 99999;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    transition: opacity 0.5s ease-out;
}

.logo {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4px;
    margin-bottom: 60px;

    .square {
        width: 50px;
        height: 50px;
        background: #0078d4;
    }
}

.spinner {
    width: 40px;
    height: 40px;
    position: relative;
    animation: rotate 2s linear infinite;
}

/* Simple spinner simulation */
.circle {
    width: 8px;
    height: 8px;
    background: white;
    border-radius: 50%;
    position: absolute;
    top: 0;
    left: 16px;
    transform-origin: 4px 20px;
}

@keyframes rotate {
    0% {
        transform: rotate(0deg);
    }

    100% {
        transform: rotate(360deg);
    }
}
</style>
