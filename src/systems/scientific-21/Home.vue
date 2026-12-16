<template>
  <div class="home-container">
    <div class="hero-section">
      <h1 class="text-3xl font-bold text-center mb-6">科学二盖一叫牌体系</h1>
      <p class="text-lg text-center mb-8">
        王建坚《科学二盖一进局逼叫系列》教学与参考工具
      </p>
      <div class="flex justify-center mb-10">
        <el-button type="primary" size="large" @click="$router.push('/sci21/opening')">
          开始学习
        </el-button>
      </div>
    </div>

    <el-divider content-position="center">项目简介</el-divider>

    <div class="intro-section mb-10">
      <p class="text-lg mb-4">
        本页面为科学二盖一叫牌体系（王建坚《科学二盖一进局逼叫系列》）的教学和参考工具，
        内容整理自系列书籍，涵盖开叫、应叫、竞争叫牌、满贯叫牌与防守技巧。
      </p>
    </div>

    <el-divider content-position="center">学习内容</el-divider>

    <div class="modules-section mb-10">
      <el-collapse accordion>
        <el-collapse-item v-for="(module, index) in modules" :key="index" :title="module.title" :name="index">
          <div class="module-content">
            <ul class="list-disc pl-6">
              <li v-for="(item, i) in module.items" :key="i" class="mb-2">
                {{ item }}
              </li>
            </ul>
          </div>
        </el-collapse-item>
      </el-collapse>
    </div>

    <div class="cta-section text-center mb-10">
      <h3 class="text-xl font-bold mb-4">准备好开始学习了吗？</h3>
      <el-button type="success" size="large" @click="$router.push('/sci21/opening')">
        开始学习科学二盖一体系
      </el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const modules = ref([
  {
    title: '1. 开叫体系',
    items: [
      '待补充：开叫点力范围说明',
      '待补充：各种开叫的具体要求',
      '待补充：特殊开叫（如阻击叫、赌博性叫品）的使用说明'
    ]
  },
  {
    title: '2. 应叫体系',
    items: [
      '待补充：1♣️开叫后的应叫',
      '待补充：1♦️开叫后的应叫',
      '待补充：1♥️/1♠️开叫后的应叫',
      '待补充：1NT开叫后的应叫',
      '待补充：2♣️/2NT开叫后的应叫',
      '待补充：阻击性开叫后的应叫'
    ]
  },
  {
    title: '3. 竞争叫牌',
    items: [
      '待补充：一盖一/二盖一争叫之后',
      '待补充：技术性加倍之后',
      '待补充：1NT争叫、双套牌争叫之后',
      '待补充：平衡位置或延迟性争叫之后',
      '待补充：阻击性争叫之后'
    ]
  },
  {
    title: '4. 满贯叫牌',
    items: [
      '待补充：满贯叫牌技巧',
      '待补充：防守叫牌策略',
      '待补充：干扰叫后的应对'
    ]
  },
  {
    title: '5. 防守技巧',
    items: [
      '待补充：首攻原则与牌张选择',
      '待补充：信号系统',
      '待补充：防守无将和有将定约的区别'
    ]
  }
])
</script>

<style scoped>
.home-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

.hero-section {
  padding: 2rem 0;
}

.module-content {
  padding: 1rem 0;
}

@media (max-width: 768px) {
  .home-container {
    padding: 1rem;
  }
}
</style>
