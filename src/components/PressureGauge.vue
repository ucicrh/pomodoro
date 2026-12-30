<!-- ===== components/PressureGauge.vue：黃銅壓力錶 (指針代表剩下的時間) ===== -->
<template>
  <!-- SVG 畫布，寬高都是 400，中心點在 (200, 200) -->
  <svg class="gauge" viewBox="0 0 400 400">
    <!-- defs：先定義好漸層，後面用 url(#名稱) 套用 -->
    <defs>
      <!-- 黃銅色漸層：亮、暗、亮交錯，看起來像金屬反光 -->
      <linearGradient id="brass" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#f3d58a" />
        <stop offset="0.35" stop-color="#a87b2f" />
        <stop offset="0.6" stop-color="#e0bb68" />
        <stop offset="1" stop-color="#5e411a" />
      </linearGradient>
      <!-- 錶面漸層：中間亮、邊緣泛黃 -->
      <radialGradient id="paper">
        <stop offset="0.5" stop-color="#efe3c4" />
        <stop offset="1" stop-color="#b59a6a" />
      </radialGradient>
    </defs>

    <!-- 最外圈的黃銅外殼 -->
    <circle cx="200" cy="200" fill="url(#brass)" r="196" />
    <!-- 內圈的深色溝槽 -->
    <circle cx="200" cy="200" fill="#2a1c0f" r="172" />
    <!-- 錶面 -->
    <circle cx="200" cy="200" fill="url(#paper)" r="164" />

    <!-- 外殼上的 8 顆鉚釘，每 45 度一顆 -->
    <circle
      v-for="n in 8"
      :key="n"
      class="rivet"
      cx="200"
      cy="16"
      r="7"
      :transform="`rotate(${n * 45} 200 200)`"
    />

    <!-- 刻度：共 51 條，每 5 條畫一條粗的長刻度 -->
    <line
      v-for="n in 51"
      :key="n"
      class="tick"
      :class="{ major: (n - 1) % 5 === 0 }"
      :transform="`rotate(${-135 + (n - 1) * 5.4} 200 200)`"
      x1="200"
      x2="200"
      y1="44"
      :y2="(n - 1) % 5 === 0 ? 62 : 53"
    />

    <!-- 刻度數字 (剩下的百分比) -->
    <text v-for="label in labels" :key="label.text" class="number" :x="label.x" :y="label.y">
      {{ label.text }}
    </text>

    <!-- 錶面上的文字：工作中或休息中 -->
    <text class="title" x="200" y="145">{{ title }}</text>

    <!-- 陀飛輪窗口，移到錶面下半部 -->
    <tourbillon-cage transform="translate(200 280)" />

    <!-- 指針：用 rotate 繞著中心轉，角度由程式算出來 -->
    <g class="needle" :style="{ transform: `rotate(${angle}deg)` }">
      <!-- 指針本體：一個細長的三角形 -->
      <polygon points="194,200 200,58 206,200" />
      <!-- 指針尾端 -->
      <rect height="30" width="8" x="196" y="200" />
    </g>

    <!-- 中心的黃銅軸帽 -->
    <circle cx="200" cy="200" fill="url(#brass)" r="17" />
  </svg>
</template>

<script setup>
// computed：由其他資料「算出來」的資料
import { computed } from 'vue'
// 陀飛輪元件
import TourbillonCage from '@/components/TourbillonCage.vue'

// 父元件 index.vue 傳進來的資料
const props = defineProps({
  // 剩下幾秒
  timeLeft: { type: Number, required: true },
  // 這一回合總共幾秒
  totalTime: { type: Number, required: true },
  // 錶面上顯示的文字
  title: { type: String, default: '' },
})

// 指針角度：時間全滿是 135 度，歸零是 -135 度 (總共掃 270 度)
const angle = computed(() => {
  // 剩下的比例 (0 到 1)；Math.min 避免超過 1
  const ratio = Math.min(1, props.timeLeft / props.totalTime)
  // 換算成角度
  return -135 + ratio * 270
})

// 刻度數字和它們在畫面上的座標
const labels = [
  { text: '0', x: 106, y: 262 },
  { text: '20', x: 100, y: 197 },
  { text: '40', x: 147, y: 118 },
  { text: '60', x: 253, y: 118 },
  { text: '80', x: 300, y: 197 },
  { text: '100', x: 294, y: 262 },
]
</script>

<style scoped>
/* 寬度跟著畫面，最大 420px */
.gauge {
  width: 100%;
  max-width: 420px;
  /* 整個錶的陰影 */
  filter: drop-shadow(0 12px 18px rgba(0, 0, 0, 0.65));
}

/* 鉚釘 */
.rivet {
  fill: #6e4f20;
  stroke: #f3d58a;
  stroke-width: 2;
}

/* 一般刻度 */
.tick {
  stroke: #3a2a18;
  stroke-width: 2;
}

/* 長刻度比較粗 */
.major {
  stroke-width: 4;
}

/* 刻度數字和標題：置中、使用襯線字體 */
.number,
.title {
  fill: #3a2a18;
  text-anchor: middle;
  font-family: Georgia, 'Noto Serif TC', 'PMingLiU', serif;
  font-size: 20px;
  font-weight: bold;
}

/* 標題大一點 */
.title {
  font-size: 24px;
}

/* 指針顏色和轉動效果 */
.needle {
  fill: #9e2b1c;
  /* 以錶的中心為旋轉軸 */
  transform-origin: 200px 200px;
  /* 角度改變時平滑移動 */
  transition: transform 0.3s ease-out;
}
</style>
