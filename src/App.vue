<template>
  <div id="app-root" @click="handleGlobalClick">
    <BootScreen />
    <Desktop />

    <Transition name="slide-up">
      <StartMenu v-if="isStartOpen" @close="isStartOpen = false" />
    </Transition>

    <Taskbar :isStartOpen="isStartOpen" @toggleStart="toggleStart" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Desktop from './components/desktop/Desktop.vue'
import Taskbar from './components/taskbar/Taskbar.vue'
import StartMenu from './components/start/StartMenu.vue'
import BootScreen from './components/system/BootScreen.vue'

const isStartOpen = ref(false)

const toggleStart = () => {
  isStartOpen.value = !isStartOpen.value
}

const handleGlobalClick = (e) => {
  // Close start menu if clicked outside
  // This is a simple implementation, might need refinement
  if (isStartOpen.value) {
    const startMenu = document.querySelector('.start-menu')
    const startBtn = document.querySelector('.start-btn')
    if (startMenu && !startMenu.contains(e.target) && startBtn && !startBtn.contains(e.target)) {
      isStartOpen.value = false
    }
  }
}
</script>

<style>
#app-root {
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.2s ease-out;
}

.slide-up-enter-from,
.slide-up-leave-to {
  transform: translate(-50%, 20px) !important;
  /* Important to override inline styles if any */
  opacity: 0;
}
</style>
