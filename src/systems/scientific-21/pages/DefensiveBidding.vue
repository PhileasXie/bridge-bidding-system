<template>
  <RulePage :data="pageData" />
</template>

<script setup lang="ts">
import RulePage from '../components/RulePage.vue'
import type { RulePageData } from '../types'

const pageData: RulePageData = {
  title: '防守叫牌',
  intro: '待补充：请参考《现代防守叫牌：机遇与挑战》等相关章节整理防守叫牌规则。',
  sections: [
    {
      title: '一、防守叫牌要点',
      blocks: [{ type: 'text', text: '待补充' }]
    }
  ]
}
</script>
