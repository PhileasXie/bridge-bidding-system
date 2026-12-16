<template>
  <RulePage :data="pageData" />
</template>

<script setup lang="ts">
import RulePage from '../components/RulePage.vue'
import type { RulePageData } from '../types'

const pageData: RulePageData = {
  title: '防守：首攻与信号',
  intro: '待补充：请参考相关章节整理首攻原则、信号系统等防守内容。',
  sections: [
    {
      title: '一、首攻原则',
      blocks: [{ type: 'text', text: '待补充' }]
    }
  ]
}
</script>
