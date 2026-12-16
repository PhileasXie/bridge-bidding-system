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

    <div v-for="(section, si) in data.sections" :key="si" class="mt-8">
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
          <p v-if="block.type === 'text'" class="whitespace-pre-line">
            {{ suitToEmoji(block.text) }}
          </p>
          <ul v-else-if="block.type === 'list'" class="list-disc pl-6">
            <li v-for="(item, ii) in block.items" :key="ii">
              {{ suitToEmoji(item) }}
            </li>
          </ul>
          <el-table
            v-else-if="block.type === 'table'"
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
    </div>
  </div>
</template>

<script setup lang="ts">
import type { RulePageData } from '../types'
import { suitToEmoji } from '../../../utils/bridge'

defineProps<{ data: RulePageData }>()
</script>
