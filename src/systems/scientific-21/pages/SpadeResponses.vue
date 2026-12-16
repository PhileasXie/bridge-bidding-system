<template>
  <RulePage :data="pageData" />
</template>

<script setup lang="ts">
import RulePage from '../components/RulePage.vue'
import type { RulePageData } from '../types'

const pageData: RulePageData = {
  title: '1♠️开叫后的应叫',
  intro: '待补充：请参考《科学二盖一进局逼叫系列》相关章节整理 1♠️ 开叫后的应叫规则。',
  sections: [
    {
      title: '一、应叫基础',
      blocks: [{ type: 'text', text: '待补充' }]
    }
  ]
}
</script>
