<!-- ===== components/TourbillonCage.vue：陀飛輪 (鐘錶裡會旋轉的擒縱機構) ===== -->
<!-- 它放在壓力錶的 <svg> 裡面，所以最外層是 <g> 群組，中心點是 (0, 0) -->
<template>
  <g>
    <!-- 錶面上挖開的圓形窗口 -->
    <circle class="window" r="52" />

    <!-- 旋轉框架：整組 12 秒轉一圈 -->
    <g class="cage">
      <!-- 框架的三支臂，每支相隔 120 度 -->
      <rect class="arm" height="48" rx="3" width="6" x="-3" y="-48" />
      <rect class="arm" height="48" rx="3" transform="rotate(120)" width="6" x="-3" y="-48" />
      <rect class="arm" height="48" rx="3" transform="rotate(240)" width="6" x="-3" y="-48" />

      <!-- 擺輪：會左右來回擺動 -->
      <g class="balance">
        <!-- 擺輪的圓環 -->
        <circle class="ring" r="32" />
        <!-- 擺輪中間的橫桿 -->
        <rect class="bar" height="4" width="64" x="-32" y="-2" />
        <!-- 橫桿兩端的配重螺絲 -->
        <circle class="screw" cx="-32" cy="0" r="4" />
        <circle class="screw" cx="32" cy="0" r="4" />
      </g>

      <!-- 游絲：三個大小不同的圓，看起來像螺旋彈簧 -->
      <circle class="spring" r="7" />
      <circle class="spring" r="11" />
      <circle class="spring" r="15" />

      <!-- 紅寶石軸承 -->
      <circle class="jewel" r="4" />
    </g>
  </g>
</template>

<style scoped>
/* 窗口底色和黃銅框 */
.window {
  fill: #140e09;
  stroke: #c59b4c;
  stroke-width: 4;
}

/* 框架臂：銀灰色 */
.arm {
  fill: #9a9288;
}

/* 擺輪圓環 */
.ring {
  fill: none;
  stroke: #e2bd6b;
  stroke-width: 4;
}

/* 橫桿和螺絲 */
.bar,
.screw {
  fill: #e2bd6b;
}

/* 游絲：細線 */
.spring {
  fill: none;
  stroke: #8fb8c9;
  stroke-width: 1;
}

/* 紅寶石 */
.jewel {
  fill: #c2303a;
}

/* 框架持續旋轉 */
.cage {
  animation: rotate-cage 12s linear infinite;
}

/* 擺輪來回擺動；alternate = 去了再倒著回來 */
.balance {
  animation: swing 0.5s ease-in-out infinite alternate;
}

/* 框架：轉一整圈 */
@keyframes rotate-cage {
  to {
    transform: rotate(360deg);
  }
}

/* 擺輪：從 -70 度擺到 70 度 */
@keyframes swing {
  from {
    transform: rotate(-70deg);
  }
  to {
    transform: rotate(70deg);
  }
}

/* 減少動態效果時停住 */
@media (prefers-reduced-motion: reduce) {
  .cage,
  .balance {
    animation: none;
  }
}
</style>
