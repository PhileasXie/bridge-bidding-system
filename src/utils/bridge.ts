// 花色缩写转 emoji，与现有页面用法一致：C/D/H/S -> ♣️/♦️/♥️/♠️
export function suitToEmoji(str: string): string {
  return str
    .replace(/C/g, '♣️')
    .replace(/D/g, '♦️')
    .replace(/H/g, '♥️')
    .replace(/S/g, '♠️')
}
