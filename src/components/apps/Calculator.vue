<template>
    <div class="app-container">
        <div class="display">0</div>
        <div class="keypad">
            <button>C</button><button>+/-</button><button>%</button><button>/</button>
            <button>7</button><button>8</button><button>9</button><button>x</button>
            <button>4</button><button>5</button><button>6</button><button>-</button>
            <button>1</button><button>2</button><button>3</button><button>+</button>
            <button class="zero">0</button><button>.</button><button>=</button>
        </div>
    </div>
</template>

<style scoped>
.app-container {
    height: 100%;
    display: flex;
    flex-direction: column;
    background: #f3f3f3;
}

.display {
    padding: 20px;
    font-size: 48px;
    text-align: right;
    font-weight: bold;
}

.keypad {
    flex: 1;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 2px;
}

button {
    border: none;
    background: white;
    font-size: 18px;
    cursor: pointer;
}

button:hover {
    background: #e5e5e5;
}

.zero {
    grid-column: span 2;
}
</style>
