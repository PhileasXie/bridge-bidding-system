<template>
  <el-container class="min-h-screen">
    <!-- 顶部导航栏 -->
    <el-header class="bg-bridge-blue text-white shadow-md">
      <div class="container mx-auto flex items-center justify-between h-full">
        <h1 class="text-2xl font-bold cursor-pointer" @click="$router.push(currentSystem.homePath)">
          {{ currentSystem.name }}叫牌体系
        </h1>
        <el-select
          :model-value="currentSystem.id"
          class="system-select"
          @change="switchSystem"
        >
          <el-option
            v-for="system in systems"
            :key="system.id"
            :label="system.name"
            :value="system.id"
          />
        </el-select>
      </div>
    </el-header>

    <el-container>
      <!-- 侧边栏 -->
      <el-aside width="220px" class="bg-white shadow-md">
        <el-menu class="h-full border-r-0" :default-active="route.path">
          <template v-for="item in currentSystem.menu" :key="item.title">
            <el-sub-menu v-if="item.children" :index="item.title">
              <template #title>
                <el-icon><component :is="item.icon" /></el-icon>
                <span>{{ item.title }}</span>
              </template>
              <el-menu-item
                v-for="child in item.children"
                :key="child.path"
                :index="child.path"
                @click="$router.push(child.path)"
              >
                {{ child.title }}
              </el-menu-item>
            </el-sub-menu>
            <el-menu-item v-else :index="item.path" @click="$router.push(item.path!)">
              <el-icon><component :is="item.icon" /></el-icon>
              <span>{{ item.title }}</span>
            </el-menu-item>
          </template>
        </el-menu>
      </el-aside>

      <!-- 主要内容区 -->
      <el-main class="bg-gray-50 main-content">
        <router-view></router-view>
        <TableOfContents />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { collectMenuPaths, systems } from '../config/systems'
import TableOfContents from './TableOfContents.vue'

const route = useRoute()
const router = useRouter()

const currentSystem = computed(
  () => systems.find((s) => s.id === route.meta.systemId) ?? systems[0]
)

// 切换体系时尽量停留在同名页面（如 /sci21/heart-responses <-> /heart-responses），
// 目标体系没有对应页面时回退到该体系首页
const switchSystem = (id: string) => {
  const target = systems.find((s) => s.id === id)
  const current = currentSystem.value
  if (!target || !current || target.id === current.id) return

  const rest = current.basePath
    ? route.path.startsWith(current.basePath)
      ? route.path.slice(current.basePath.length)
      : ''
    : route.path

  const candidate = rest && rest !== '/' ? target.basePath + rest : ''
  const path =
    candidate && collectMenuPaths(target).has(candidate)
      ? candidate
      : target.entryPath
  router.push(path)
}
</script>

<style scoped>
.el-header {
  height: 60px;
  line-height: 60px;
  padding: 0 20px;
}

.el-aside {
  border-right: 1px solid #e5e7eb;
}

:deep(.el-menu) {
  border-right: none;
}

:deep(.el-menu--horizontal) {
  border-bottom: none;
}

:deep(.el-menu-item.is-active) {
  color: #f6ad55;
}

:deep(.el-menu-item:hover) {
  color: #f6ad55;
}

.system-select {
  width: 160px;
}

/* 主内容区域样式 */
.main-content {
  padding: 20px 260px 20px 20px;
}

/* 移动端适配 */
@media (max-width: 768px) {
  .el-header {
    padding: 0 10px;
  }

  .el-header h1 {
    font-size: 1.2rem;
  }

  .system-select {
    width: 120px;
  }

  :deep(.el-menu--horizontal) {
    display: none; /* 隐藏水平菜单 */
  }

  .el-aside {
    width: 100% !important;
    position: fixed;
    bottom: 0;
    left: 0;
    z-index: 1000;
    height: auto !important;
    border-top: 1px solid #e5e7eb;
    border-right: none;
  }

  :deep(.el-menu) {
    flex-direction: row;
    overflow-x: auto;
    white-space: nowrap;
  }

  :deep(.el-sub-menu__title),
  :deep(.el-menu-item) {
    padding: 0 12px;
  }

  .main-content {
    padding: 20px; /* 移动端移除右侧padding */
  }

  .el-main {
    padding-bottom: 60px; /* 给底部菜单留空间 */
  }
}

/* 微信浏览器特定样式 */
@media (prefers-color-scheme: dark) {
  /* 适配微信深色模式 */
  .el-header {
    background-color: #1a1a1a !important;
  }

  .el-aside {
    background-color: #2d2d2d !important;
    border-top-color: #444;
  }

  .el-main {
    background-color: #121212 !important;
  }
}
</style>
