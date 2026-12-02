export interface ForumActivityPost {
  id: string
  title: string
  date: string
  text: string
}

export function getActivityMonth(title: string): string | null {
  const match = title.trim().match(/^(\d{4}\.\d{1,2})(?:\s|$)/)
  return match?.[1] ?? null
}

export function getLatestMonthlyActivity(posts: ForumActivityPost[]): ForumActivityPost | null {
  return posts.find((post) => getActivityMonth(post.title) !== null) ?? null
}

export function getMonthlyActivities(posts: ForumActivityPost[], months: string[]): ForumActivityPost[] {
  const requestedMonths = new Set(months)
  return posts.filter((post) => {
    const month = getActivityMonth(post.title)
    return month !== null && requestedMonths.has(month)
  })
}

export function getMissingActivityMonths(posts: ForumActivityPost[], months: string[]): string[] {
  const presentMonths = new Set(getMonthlyActivities(posts, months).map((post) => getActivityMonth(post.title)))
  return months.filter((month) => !presentMonths.has(month))
}

export function getActivityPeriod(text: string): string {
  const match = text.match(/[（(](\d{1,2}\.\d{1,2}\s*~\s*\d{1,2}\.\d{1,2})[）)]/)
  return match?.[1] ?? ''
}

// 万圣节玩法在每年的活动中保持不变；独立于论坛原帖，避免同步时被覆盖。
export const HALLOWEEN_FIXED_NOTES = [
  '击败怪物：鬼精灵欧姆、小红帽 10 个。任务地点：圣诞小屋。',
  '捕捉鬼精灵欧姆：地点为黄金陵；使用道具：欧姆·道具球。',
] as const

// 圣诞节玩法在每年的活动中保持不变；独立于论坛原帖，避免同步时被覆盖。
export const CHRISTMAS_FIXED_NOTES = [
  '挂机圣诞小屋一个月。',
] as const

export function getFixedActivityNotes(title: string): string[] {
  if (/万圣|halloween/i.test(title)) return [...HALLOWEEN_FIXED_NOTES]
  if (/圣诞|christmas/i.test(title)) return [...CHRISTMAS_FIXED_NOTES]
  return []
}

export function getFixedActivityLabel(title: string): string {
  if (/万圣|halloween/i.test(title)) return '万圣节固定玩法'
  if (/圣诞|christmas/i.test(title)) return '圣诞节固定玩法'
  return '节日固定玩法'
}
