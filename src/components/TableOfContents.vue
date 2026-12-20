<template>
  <div class="table-of-contents" v-if="headings.length > 0">
    <div class="toc-title">目录</div>
    <ul class="toc-list">
      <li
        v-for="heading in headings"
        :key="heading.id"
        :class="['toc-item', { active: activeId === heading.id }]"
        @click="scrollTo(heading.id)"
      >
        <span class="toc-text">{{ heading.text }}</span>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

interface Heading {
  id: string
  text: string
  level: number
}

const headings = ref<Heading[]>([])
const activeId = ref<string>('')

// 提取页面中的标题
const extractHeadings = () => {
  const elements = document.querySelectorAll('h2[id], h3[id]')
  const result: Heading[] = []

  elements.forEach((el) => {
    const id = el.getAttribute('id')
    const text = el.textContent || ''
    if (id) {
      result.push({
        id,
        text,
        level: el.tagName === 'H2' ? 2 : 3
      })
    }
  })

  headings.value = result
}

// 滚动到指定位置
const scrollTo = (id: string) => {
  const element = document.getElementById(id)
  if (element) {
    const offset = 80 // 顶部导航栏高度
    const elementPosition = element.getBoundingClientRect().top
    const offsetPosition = elementPosition + window.pageYOffset - offset

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    })
  }
}

// 监听滚动，高亮当前章节
const handleScroll = () => {
  const scrollPosition = window.scrollY + 100
  let currentId = ''

  headings.value.forEach((heading) => {
    const element = document.getElementById(heading.id)
    if (element) {
      const top = element.offsetTop
      if (scrollPosition >= top) {
        currentId = heading.id
      }
    }
  })

  if (currentId) {
    activeId.value = currentId
  } else if (headings.value.length > 0) {
    activeId.value = headings.value[0].id
  }
}

let observer: MutationObserver | null = null

onMounted(() => {
  // 延迟提取标题，确保DOM已渲染
  setTimeout(() => {
    extractHeadings()
    handleScroll()
  }, 300)

  // 监听滚动
  window.addEventListener('scroll', handleScroll)

  // 监听DOM变化（例如从其他页面返回时）
  observer = new MutationObserver(() => {
    setTimeout(() => {
      extractHeadings()
      handleScroll()
    }, 100)
  })

  observer.observe(document.body, {
    childList: true,
    subtree: true
  })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  if (observer) {
    observer.disconnect()
  }
})
</script>

<style scoped>
.table-of-contents {
  position: fixed;
  right: 20px;
  top: 80px;
  max-height: calc(100vh - 100px);
  overflow-y: auto;
  padding: 16px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  width: 250px;
  z-index: 100;
}

.toc-title {
  font-size: 16px;
  font-weight: 600;
  color: #1a365d;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 2px solid #e5e7eb;
}

.toc-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.toc-item {
  padding: 8px 12px;
  cursor: pointer;
  border-radius: 4px;
  margin-bottom: 4px;
  font-size: 14px;
  color: #666;
  transition: all 0.2s;
  line-height: 1.5;
}

.toc-item:hover {
  background-color: #f5f7fa;
  color: #1a365d;
}

.toc-item.active {
  background-color: #e6f0ff;
  color: #1a365d;
  font-weight: 500;
  border-left: 3px solid #1a365d;
}

.toc-text {
  display: block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 平板适配 (768px - 1024px) */
@media (min-width: 769px) and (max-width: 1024px) {
  .table-of-contents {
    right: 10px;
    width: 200px;
    max-height: calc(100vh - 120px);
  }

  .toc-title {
    font-size: 14px;
  }

  .toc-item {
    font-size: 13px;
    padding: 6px 10px;
  }
}

/* 移动端隐藏 (≤768px) */
@media (max-width: 768px) {
  .table-of-contents {
    display: none;
  }
}
</style>
