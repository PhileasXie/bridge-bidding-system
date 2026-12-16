<template>
  <RulePage :data="pageData" />
</template>

<script setup lang="ts">
import RulePage from '../components/RulePage.vue'
import type { RulePageData } from '../types'

const pageData: RulePageData = {
  title: '满贯叫牌',
  intro: '待补充：请参考《现代满贯叫牌——技巧与默契》等相关章节整理满贯叫牌规则。',
  sections: [
    {
      title: '一、满贯叫牌基础',
      blocks: [{ type: 'text', text: '待补充' }]
    }
  ]
}
</script>
