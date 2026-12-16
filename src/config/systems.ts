import type { Component } from 'vue'
import {
  ChatDotRound,
  Document,
  Reading,
  Ticket,
  Tickets,
} from '@element-plus/icons-vue'

export interface SystemMenuChild {
  path: string
  title: string
}

export interface SystemMenuItem {
  title: string
  path?: string
  icon?: Component
  children?: SystemMenuChild[]
}

export interface BiddingSystem {
  id: string
  name: string
  description: string
  // 路由前缀，默认体系（二盖一）为空字符串
  basePath: string
  // 体系首页路径（标题点击、体系切换兜底）
  homePath: string
  // 「进入体系」入口路径
  entryPath: string
  menu: SystemMenuItem[]
}

// 各体系共用的菜单结构，path 均为相对路径（以 / 开头）
const baseMenu: SystemMenuItem[] = [
  {
    title: '开叫体系',
    path: '/opening',
    icon: Document,
  },
  {
    title: '应叫体系',
    icon: ChatDotRound,
    children: [
      { path: '/club-responses', title: '1♣️开叫后的应叫' },
      { path: '/diamond-responses', title: '1♦️开叫后的应叫' },
      { path: '/heart-responses', title: '1♥️开叫后的应叫' },
      { path: '/spade-responses', title: '1♠️开叫后的应叫' },
      { path: '/notrump-responses', title: '1NT开叫后的应叫' },
      { path: '/two-club-responses', title: '2♣️开叫后的应叫' },
      { path: '/two-notrump-responses', title: '2NT开叫后的应叫' },
      { path: '/preemptive-opening-bid', title: '阻击性开叫后的应叫' },
    ],
  },
  {
    title: '满贯叫牌',
    path: '/slam-bids',
    icon: Reading,
  },
  {
    title: '防守叫牌',
    path: '/defensive-bidding',
    icon: Tickets,
  },
  {
    title: '防守',
    path: '/opening-lead-and-signals',
    icon: Ticket,
  },
]

function withPrefix(items: SystemMenuItem[], prefix: string): SystemMenuItem[] {
  return items.map((item) => ({
    ...item,
    path: item.path ? prefix + item.path : undefined,
    children: item.children?.map((c) => ({ ...c, path: prefix + c.path })),
  }))
}

export const systems: BiddingSystem[] = [
  {
    id: 'er-gai-yi',
    name: '新睿二盖一',
    description: '新睿桥牌二盖一叫牌体系',
    basePath: '',
    homePath: '/',
    entryPath: '/opening',
    menu: baseMenu,
  },
  {
    id: 'sci21',
    name: '科学二盖一',
    description: '王建坚《科学二盖一进局逼叫系列》叫牌体系',
    basePath: '/sci21',
    homePath: '/sci21',
    entryPath: '/sci21/opening',
    menu: withPrefix(baseMenu, '/sci21'),
  },
]

// 收集某体系菜单中所有可导航的路径（用于体系切换时判断目标页是否存在）
export function collectMenuPaths(system: BiddingSystem): Set<string> {
  const paths = new Set<string>()
  for (const item of system.menu) {
    if (item.path) paths.add(item.path)
    item.children?.forEach((c) => paths.add(c.path))
  }
  return paths
}
