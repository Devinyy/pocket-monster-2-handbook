import { Typography, Card, Alert, Tag, Row, Col, Button, Collapse } from 'antd'
import { LinkOutlined, PlayCircleOutlined, CommentOutlined, ToolOutlined } from '@ant-design/icons'
import type { ReactNode } from 'react'
import { PageHeader } from '../components/common'
import {
  SERVER_LINKS, REGISTER_TIPS, SERVER_FEATURES_DETAIL, SERVER_MECHANICS,
  MONTHLY_ACTIVITIES, PURCHASE_NOTES, UPDATE_NOTES,
} from '../data/server'
import {
  getActivityMonth,
  getActivityPeriod,
  getFixedActivityLabel,
  getFixedActivityNotes,
  getMissingActivityMonths,
  getMonthlyActivities,
  type ForumActivityPost,
} from '../data/activity'
import forumPosts from '../data/forum.json'

const { Title, Paragraph } = Typography
const FORUM = forumPosts as ForumActivityPost[]
const MONTHLY_ACTIVITY_MONTHS = ['2026.6', '2026.7', '2026.8', '2026.9', '2026.10', '2026.11', '2026.12']
const FORUM_MONTHLY_ACTIVITIES = getMonthlyActivities(FORUM, MONTHLY_ACTIVITY_MONTHS)
const MISSING_MONTHS = getMissingActivityMonths(FORUM, MONTHLY_ACTIVITY_MONTHS)
const FORUM_MONTH_KEYS = new Set(FORUM_MONTHLY_ACTIVITIES.map((post) => getActivityMonth(post.title)))

const LINK_ICONS: Record<string, ReactNode> = {
  game: <PlayCircleOutlined />,
  forum: <CommentOutlined />,
  tool: <ToolOutlined />,
}

const Bullets = ({ items }: { items: string[] }) => (
  <ul style={{ margin: 0, paddingLeft: 18 }}>
    {items.map((it, i) => <li key={i} style={{ fontSize: 13.5, lineHeight: 1.8 }}>{it}</li>)}
  </ul>
)

export default function Activities() {
  return (
    <div>
      <PageHeader title="本服公告 · 活动" sub="逐光服 · 链接 / 月度活动 / 特色改动 / 长期机制（整理自官方论坛，内容完整）" />

      {/* 快速链接 */}
      <Title level={3} id="links">快速链接</Title>
      <Row gutter={[14, 14]}>
        {SERVER_LINKS.map((l) => (
          <Col xs={24} sm={8} key={l.label}>
            <Card size="small" style={{ height: '100%' }}>
              <div style={{ fontSize: 24, color: 'var(--wiki-accent2, #7b9aff)' }}>{LINK_ICONS[l.icon]}</div>
              <div style={{ fontWeight: 700, fontSize: 15, margin: '6px 0 2px' }}>{l.label}</div>
              <div className="card-desc" style={{ marginTop: 0, marginBottom: 10 }}>{l.desc}</div>
              <Button type="primary" size="small" icon={<LinkOutlined />} href={l.url} target="_blank" rel="noreferrer">打开</Button>
            </Card>
          </Col>
        ))}
      </Row>
      <Alert type="info" showIcon style={{ marginTop: 12 }}
        message="区服信息 / 新手须知" description={<Bullets items={REGISTER_TIPS} />} />

      {/* 月度活动（完整） */}
      <Title level={3} id="monthly" style={{ marginTop: 26 }}>月度活动</Title>
      <Row gutter={[14, 14]}>
        {FORUM_MONTHLY_ACTIVITIES.map((activity) => {
          const period = getActivityPeriod(activity.text)
          const fixedNotes = getFixedActivityNotes(activity.title)
          return (
            <Col xs={24} key={activity.id}>
              <Card
                size="small"
                title={(
                  <span>
                    {activity.title}
                    <Tag color="geekblue">论坛原帖</Tag>
                    {period && <Tag>{period}</Tag>}
                  </span>
                )}
              >
                <div style={{ whiteSpace: 'pre-wrap', fontSize: 13.5, lineHeight: 1.8 }}>
                  {activity.text || '（论坛原帖无正文）'}
                </div>
                {fixedNotes.length > 0 && (
                  <Card size="small" title={getFixedActivityLabel(activity.title)} style={{ marginTop: 14 }}>
                    <Bullets items={fixedNotes} />
                  </Card>
                )}
              </Card>
            </Col>
          )
        })}
        <Col xs={24}>
          <Alert
            type={MISSING_MONTHS.length > 0 ? 'warning' : 'success'}
            showIcon
            message={MISSING_MONTHS.length > 0
              ? `论坛原帖缺少 ${MISSING_MONTHS.join('、')}，页面未补写活动内容。`
              : '2026.6 至 2026.12 月度活动均已按论坛原帖同步。'}
          />
        </Col>
        {MONTHLY_ACTIVITIES.filter((m) => !FORUM_MONTH_KEYS.has(m.month)).map((m) => (
          <Col xs={24} key={m.month}>
            <Card size="small" title={<span>{m.title} <Tag color="geekblue">{m.month}</Tag> <Tag>{m.period}</Tag></span>}>
              {m.sections.map((s) => (
                <div key={s.label} style={{ marginBottom: 10 }}>
                  <Paragraph strong style={{ margin: '0 0 4px' }}>{s.label}</Paragraph>
                  <Bullets items={s.items} />
                </div>
              ))}
            </Card>
          </Col>
        ))}
      </Row>

      {/* 长期机制 */}
      <Title level={3} id="mechanics" style={{ marginTop: 26 }}>长期机制</Title>
      <Row gutter={[14, 14]}>
        {SERVER_MECHANICS.map((m) => (
          <Col xs={24} md={8} key={m.title}>
            <Card size="small" title={m.title} style={{ height: '100%' }}>
              <Paragraph style={{ margin: 0, fontSize: 13, lineHeight: 1.8 }}>{m.desc}</Paragraph>
            </Card>
          </Col>
        ))}
      </Row>

      {/* 本服特色改动（全 22 条） */}
      <Title level={3} id="features" style={{ marginTop: 26 }}>本服特色改动</Title>
      <Row gutter={[14, 14]}>
        {SERVER_FEATURES_DETAIL.map((g) => (
          <Col xs={24} md={12} key={g.title}>
            <Card size="small" title={g.title} style={{ height: '100%' }}><Bullets items={g.items} /></Card>
          </Col>
        ))}
      </Row>

      {/* 更新日志 + 抢购 */}
      <Title level={3} id="updates" style={{ marginTop: 26 }}>更新日志与抢购说明</Title>
      <Row gutter={[14, 14]}>
        <Col xs={24} md={16}>
          <Card size="small" title="更新日志要点" style={{ height: '100%' }}><Bullets items={UPDATE_NOTES} /></Card>
        </Col>
        <Col xs={24} md={8}>
          <Card size="small" title="抢购说明" style={{ height: '100%' }}><Bullets items={PURCHASE_NOTES} /></Card>
        </Col>
      </Row>

      {/* 最新论坛原文（由定时任务自动同步） */}
      {FORUM.length > 0 && (
        <>
          <Title level={3} id="forum" style={{ marginTop: 26 }}>最新论坛原文</Title>
          <Alert type="info" showIcon style={{ marginBottom: 14 }}
            message="以下为论坛帖子原文，由定时任务自动同步，点击展开查看完整内容。" />
          <Collapse
            items={FORUM.map((p) => ({
              key: p.id,
              label: <span>{p.title} {p.date && <Tag style={{ marginInlineStart: 6 }}>{p.date}</Tag>}</span>,
              children: <div style={{ whiteSpace: 'pre-wrap', fontSize: 13, lineHeight: 1.8 }}>{p.text || '（无正文）'}</div>,
            }))}
          />
        </>
      )}

      <Paragraph type="secondary" style={{ marginTop: 16, fontSize: 12 }}>
        进阶合成 / 涅槃公式见 <a href="#/synthesis">合成 · 涅槃</a> 页「逐光服进阶公式」。资料由论坛定时同步，可能随版本更新。
      </Paragraph>
    </div>
  )
}
