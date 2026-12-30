<!-- ===== components/ParticleBackground.vue：粒子和連接線，會跟滑鼠互動 ===== -->
<template>
  <!-- canvas 是可以用程式畫圖的畫布；ref 讓程式拿得到它 -->
  <canvas ref="canvas" class="particles"></canvas>
</template>

<script setup>
// onMounted：元件出現在畫面上時執行；onUnmounted：元件消失時執行
import { onMounted, onUnmounted, useTemplateRef } from 'vue'

// 取得上面的 canvas
const canvas = useTemplateRef('canvas')

// 兩個粒子距離小於這個值就連線
const LINK_DISTANCE = 130
// 粒子和滑鼠距離小於這個值就連到滑鼠
const MOUSE_DISTANCE = 200

// 所有粒子
let particles = []
// 滑鼠位置；一開始放在畫面外，才不會連到東西
const mouse = { x: -1000, y: -1000 }
// 畫筆
let context
// 動畫的編號，離開時用來停止
let animationId

// 使用者有沒有要求減少動態效果
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

// 讓畫布和視窗一樣大，並重新產生粒子
const resize = () => {
  // 畫布寬高 = 視窗寬高
  canvas.value.width = window.innerWidth
  canvas.value.height = window.innerHeight

  // 粒子數量依畫面面積決定，最多 120 個
  const count = Math.min(120, Math.floor((window.innerWidth * window.innerHeight) / 12_000))

  // 清空後重新產生
  particles = []
  for (let i = 0; i < count; i++) {
    particles.push({
      // 隨機位置
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      // 隨機速度 (-0.3 到 0.3)
      speedX: (Math.random() - 0.5) * 0.6,
      speedY: (Math.random() - 0.5) * 0.6,
    })
  }
}

// 畫一條線；距離越遠越透明
const drawLine = (from, to, maxDistance) => {
  // Math.hypot 算出兩點的距離
  const distance = Math.hypot(from.x - to.x, from.y - to.y)
  // 太遠就不畫
  if (distance > maxDistance) return

  // 透明度：距離 0 時最清楚
  context.strokeStyle = `rgba(255, 196, 110, ${1 - distance / maxDistance})`
  // 開始一條路徑
  context.beginPath()
  // 起點
  context.moveTo(from.x, from.y)
  // 終點
  context.lineTo(to.x, to.y)
  // 畫出來
  context.stroke()
}

// 每一格動畫執行一次
const draw = () => {
  // 清掉上一格
  context.clearRect(0, 0, canvas.value.width, canvas.value.height)

  // 處理每一個粒子
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i]

    // 移動
    if (!reduceMotion) {
      p.x += p.speedX
      p.y += p.speedY
    }

    // 碰到左右邊界就反彈
    if (p.x < 0 || p.x > canvas.value.width) p.speedX *= -1
    // 碰到上下邊界就反彈
    if (p.y < 0 || p.y > canvas.value.height) p.speedY *= -1

    // 畫粒子 (一個小圓點)
    context.fillStyle = '#ffc46e'
    context.beginPath()
    context.arc(p.x, p.y, 2, 0, Math.PI * 2)
    context.fill()

    // 和後面的每個粒子比距離，近的就連線
    for (let j = i + 1; j < particles.length; j++) {
      drawLine(p, particles[j], LINK_DISTANCE)
    }

    // 和滑鼠連線
    drawLine(p, mouse, MOUSE_DISTANCE)
  }

  // 要求瀏覽器下一格再呼叫 draw
  animationId = requestAnimationFrame(draw)
}

// 滑鼠或手指移動時，記住位置
const onPointerMove = (event) => {
  mouse.x = event.clientX
  mouse.y = event.clientY
}

// 滑鼠離開視窗時，移回畫面外
const onPointerLeave = () => {
  mouse.x = -1000
  mouse.y = -1000
}

// 元件出現時
onMounted(() => {
  // 取得 2D 畫筆
  context = canvas.value.getContext('2d')
  // 設定大小和粒子
  resize()
  // 開始動畫
  draw()
  // 監聽事件
  window.addEventListener('resize', resize)
  window.addEventListener('pointermove', onPointerMove)
  document.addEventListener('pointerleave', onPointerLeave)
})

// 元件消失時：停止動畫、移除監聽
onUnmounted(() => {
  cancelAnimationFrame(animationId)
  window.removeEventListener('resize', resize)
  window.removeEventListener('pointermove', onPointerMove)
  document.removeEventListener('pointerleave', onPointerLeave)
})
</script>

<style scoped>
/* 固定鋪滿整個畫面 */
.particles {
  position: fixed;
  inset: 0;
  /* 滑鼠點擊會穿過畫布，不會擋住按鈕 */
  pointer-events: none;
}
</style>
