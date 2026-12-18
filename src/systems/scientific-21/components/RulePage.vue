<template>
  <div class="bridge-card">
    <h2 class="bridge-title" id="page-title">{{ data.title }}</h2>
    <p v-if="data.intro" class="text-gray-600 mb-4">{{ data.intro }}</p>

    <el-table
      v-if="data.summary"
      :data="data.summary.rows"
      style="width: 100%"
      border
      class="mb-8"
    >
      <el-table-column
        v-for="(col, ci) in data.summary.columns"
        :key="ci"
        :label="col"
        :width="ci === 0 ? 100 : undefined"
      >
        <template #default="{ row }">
          {{ suitToEmoji(String(row[ci] ?? '')) }}
        </template>
      </el-table-column>
    </el-table>

    <div v-for="(section, si) in data.sections" :key="si" :class="['section-wrapper', si > 0 ? 'mt-12' : '']">
      <h2
        v-if="(section.level ?? 2) === 2"
        class="bridge-title"
        :id="`section-${si + 1}`"
      >
        {{ suitToEmoji(section.title) }}
      </h2>
      <h3 v-else class="bridge-subtitle" :id="`section-${si + 1}`">
        {{ suitToEmoji(section.title) }}
      </h3>
      <div class="prose max-w-none">
        <template v-for="(block, bi) in section.blocks" :key="bi">
          <div :class="['block-wrapper', bi > 0 ? 'mt-8' : '']">
            <h5 v-if="block.title" :class="['block-title', 'mb-2', block.titleStyle === 'bid' ? 'block-title-bid' : '']">
              <template v-if="Array.isArray(block.title)">
                <span v-for="(line, li) in block.title" :key="li" class="block-title-line">
                  {{ suitToEmoji(line) }}
                </span>
              </template>
              <template v-else>
                {{ suitToEmoji(block.title) }}
              </template>
            </h5>
            <p v-if="block.type === 'text'" class="whitespace-pre-line">
              {{ suitToEmoji(block.text) }}
            </p>
            <ul v-else-if="block.type === 'list'" class="list-disc pl-6">
              <li v-for="(item, ii) in block.items" :key="ii">
                {{ suitToEmoji(item) }}
              </li>
            </ul>
            <template v-if="block.type === 'table'">
              <p v-if="block.caption" class="table-caption text-sm text-gray-600 mb-2 font-medium text-center">
                {{ suitToEmoji(block.caption) }}
              </p>
              <el-table
                :data="block.rows"
                style="width: 100%"
                border
                class="my-4"
              >
                <el-table-column
                  v-for="(col, ci) in block.columns"
                  :key="ci"
                  :label="col"
                  :width="ci === 0 ? 100 : undefined"
                >
                  <template #default="{ row }">
                    {{ suitToEmoji(String(row[ci] ?? '')) }}
                  </template>
                </el-table-column>
              </el-table>
            </template>
          </div>
        </template>
      </div>

      <!-- Q&A -->
      <div v-if="section.qa && section.qa.length > 0" class="qa-section mt-6">
        <h4 class="qa-title">常见问题</h4>
        <el-collapse accordion>
          <el-collapse-item
            v-for="(item, qi) in section.qa"
            :key="qi"
            :title="suitToEmoji(item.question)"
            :name="qi"
          >
            <p class="qa-answer whitespace-pre-line">{{ suitToEmoji(item.answer) }}</p>
          </el-collapse-item>
        </el-collapse>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { RulePageData } from '../types'
import { suitToEmoji } from '../../../utils/bridge'

defineProps<{ data: RulePageData }>()
</script>

<style scoped>
.qa-section {
  background: #f9fafb;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
}

:deep(.el-collapse-item__wrap) {
  border-bottom: none !important;
}

:deep(.el-collapse-item__header) {
  padding: 12px 16px !important;
  background: white;
  border-radius: 6px;
  border: 1px solid #e5e7eb;
  margin-bottom: 8px;
}

:deep(.el-collapse-item__content) {
  padding: 12px 16px !important;
  background: white;
  border-radius: 6px;
  border: 1px solid #e5e7eb;
  border-top: none;
}

.qa-title {
  font-size: 16px;
  font-weight: 600;
  color: #1a365d;
  margin-bottom: 12px;
}

.qa-answer {
  color: #4b5563;
  line-height: 1.6;
  text-align: left;
}

.block-title {
  font-size: 19px;
  font-weight: 600;
  color: #374151;
}

.block-title-bid {
  color: #dc2626;
  font-family: monospace;
  font-size: 18px;
}

.block-title-line {
  display: block;
  white-space: pre;
}

.block-wrapper {
  padding-bottom: 24px;
  border-bottom: 1px solid #e5e7eb;
}

.block-wrapper:last-child {
  border-bottom: none;
}

.section-wrapper {
  padding-bottom: 32px;
  border-bottom: 2px solid #d1d5db;
}

.section-wrapper:last-child {
  border-bottom: none;
}

/* 修复 el-collapse-item 箭头在文字换行时的对齐问题 */
:deep(.el-collapse-item__header) {
  display: flex !important;
  align-items: center !important;
  justify-content: space-between !important;
  height: auto !important;
  line-height: 1.5 !important;
}

:deep(.el-collapse-item__arrow) {
  margin-left: auto !important;
  flex-shrink: 0 !important;
  align-self: flex-start !important;
  margin-top: 4px !important;
}

/* 增加 Q&A item 之间的间距 */
:deep(.el-collapse-item) {
  margin-bottom: 12px;
}

:deep(.el-collapse-item:last-child) {
  margin-bottom: 0;
}
</style>
