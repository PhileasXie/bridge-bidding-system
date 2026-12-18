// 科学二盖一页面内容的数据结构
// 每个内容页只需填写一个 pageData 对象即可，RulePage 负责渲染。

export type RuleBlock =
  | { type: 'text'; text: string; title?: string | string[]; titleStyle?: 'default' | 'bid' }
  | { type: 'list'; items: string[]; title?: string | string[]; titleStyle?: 'default' | 'bid' }
  | { type: 'table'; columns: string[]; rows: string[][]; caption?: string; title?: string | string[]; titleStyle?: 'default' | 'bid' }

export interface RuleSection {
  title: string
  level?: 2 | 3 // 2 -> h2.bridge-title, 3 -> h3.bridge-subtitle，默认 2
  blocks: RuleBlock[]
  qa?: { question: string; answer: string }[] // 章节问答
}

export interface RulePageData {
  title: string
  intro?: string
  summary?: {
    columns: string[]
    rows: string[][]
  }
  sections: RuleSection[]
}
