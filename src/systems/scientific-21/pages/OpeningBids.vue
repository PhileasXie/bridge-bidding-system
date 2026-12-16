<template>
  <RulePage :data="pageData" />
</template>

<script setup lang="ts">
import RulePage from '../components/RulePage.vue'
import type { RulePageData } from '../types'

const pageData: RulePageData = {
  title: '开叫体系',
  intro: '待补充：科学二盖一开叫体系总览，请参考《科学二盖一进局逼叫系列》相关章节整理。',
  summary: {
    columns: ['叫品', '点力范围', '描述'],
    rows: [
      ['Pass', '0-11点', '均型牌'],
      ['1C/1D', '12-21点', '没有5张高花套'],
      ['1H/1S', '12-21点', '5张以上H/S，第3家允许轻开叫'],
      ['1NT', '15-17点', '平均牌型，允许有5张高花套'],
      ['2C', '22点以上', '任意牌型；或18点以上，9个以上赢墩'],
      ['2NT', '20-21点', '平均牌型，允许有5张高花套']
    ]
  }
}
</script>
