import { motion } from 'framer-motion'
import { FOCUS_POINTS } from '../data/focusPoints'

// 履历数据（双语，占位稿：贴合本人背景，年份与细节待本人确认后替换）。
interface ResumeGroup {
  heading?: string
  sub?: string
  items?: string[]
}
interface ResumeEntry {
  period: string
  place: string
  role?: string
  points?: string[]
  groups?: ResumeGroup[]
}
const RESUME: Record<'en' | 'zh', { title: string; entries: ResumeEntry[] }> = {
  en: {
    title: 'Résumé',
    entries: [
      {
        period: 'Stage 01',
        place: 'E-commerce Visuals & Data',
        role: 'Product imagery · price tables · sales data',
        points: [
          'Pixel-level main/detail image editing for 3C products — zero changes outside the target area',
          'Price-table and sales-data checks in Excel: formulas and values verified, never silently altered',
        ],
      },
      {
        period: 'Stage 02',
        place: 'ComfyUI Product-Image Workflow',
        role: 'Generative imagery for e-commerce',
        points: [
          'Full-featured ComfyUI template for product hero images, delivered and in real use',
          'Editable Chinese text layers and layer compositing when real product photos must stay exact',
        ],
      },
      {
        period: 'Stage 03',
        place: 'Local LLM Deployment & RAG',
        role: 'Ollama · Open WebUI · Chroma · bge-m3',
        points: [
          'Local-first stack: models, vector search and chat UI running on my own hardware',
          'MCP tooling, evaluation sets and prompt versioning — prove it with data, not vibes',
        ],
      },
      {
        period: 'Stage 04',
        place: 'Customs Item Review System',
        role: 'MVP + 27-case evaluation baseline',
        points: [
          'Automated review of inbound/outbound items with a measured accuracy baseline',
          'Next: decision-source highlighting and persistent audit history, target ≥95% accuracy',
        ],
      },
      {
        period: 'Now',
        place: 'AI Workflow Productization',
        groups: [
          {
            heading: 'FDE-style delivery',
            sub: 'local deployment + workflow harness',
            items: [
              'Packaging AI workflows as verifiable, sellable products for small teams',
              'Skeleton in the cloud, core on local hardware — customer data never leaves',
            ],
          },
        ],
      },
    ],
  },
  zh: {
    title: 'Résumé',
    entries: [
      {
        period: '阶段 01',
        place: '电商素材与数据运营',
        role: '商品主图 / 详情图 · 价格表 · 销售数据',
        points: [
          '3C 数码商品图像素级编辑，目标区域外改动为 0',
          'Excel 价格表与销售数据校验：公式和数值逐项核对，绝不擅自改动',
        ],
      },
      {
        period: '阶段 02',
        place: 'ComfyUI 电商主图工作流',
        role: '生成式商品图',
        points: [
          '全功能 ComfyUI 主图模板已交付，正在实际业务中应用',
          '真实实物图与精确中文走图层合成 + 可编辑文字层，并向完全生成新图推进',
        ],
      },
      {
        period: '阶段 03',
        place: '本地大模型部署与 RAG',
        role: 'Ollama · Open WebUI · Chroma · bge-m3',
        points: [
          '本地优先的完整链路：模型、向量检索与对话界面都跑在自己的硬件上',
          'MCP 工具链、评测集与 Prompt 版本化——用数据证明效果，不靠感觉',
        ],
      },
      {
        period: '阶段 04',
        place: '出入境物品自动审核系统',
        role: 'MVP + 27 条评测集基线',
        points: [
          '物品自动审核已跑通 MVP，并建立可复现的准确率基线',
          '下一步：判定依据溯源高亮、审核历史落盘存档，准确率目标不低于 95%',
        ],
      },
      {
        period: '现在',
        place: 'AI 工作流产品化',
        groups: [
          {
            heading: 'FDE 式交付',
            sub: '本地部署 + 工作流 Harness',
            items: [
              '把 AI 工作流打包成可验证、可出售的产品，服务中小公司与团队',
              '骨架放云端、核心放本地——客户数据绝不外传',
            ],
          },
        ],
      },
    ],
  },
}

// 履历条目依次对应 glb 里的聚焦锚点（相机停靠点），顺序须与 entries 一致。
// 名单是唯一真源，见 data/focusPoints.ts（Scene.tsx 也从那里取）。
const POINT_ORDER = FOCUS_POINTS

const EASE = [0.22, 1, 0.36, 1]
const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
}
const itemV = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

function Group({ group }: { group: ResumeGroup }) {
  return (
    <motion.div className="tl-group" variants={itemV}>
      <div className="tl-group-head">
        <span>{group.heading}</span>
        {group.sub && <span className="tl-group-sub">{group.sub}</span>}
      </div>
      {group.items && (
        <ul className="tl-points">
          {group.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      )}
    </motion.div>
  )
}

function Entry({ entry, index }: { entry: ResumeEntry; index: number }) {
  return (
    <motion.div
      className="tl-entry"
      data-point={POINT_ORDER[index]}
      variants={containerV}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
    >
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />
      {/* tl-body 包住文字内容（点保持在外做时间轴标记）：移动端可给它加卡片衬底，
          且它紧贴内容高度，不含 tl-entry 用于排布的大 padding。
          用普通 div（非 motion）：framer 变体经 React context 穿透它，叶子元素仍是
          tl-entry 的直接 stagger 子级，入场动画与包裹前完全一致。 */}
      <div className="tl-body">
        <motion.div className="tl-period" variants={itemV}>
          {entry.period}
        </motion.div>
        <motion.div className="tl-head" variants={itemV}>
          <h3 className="tl-place">{entry.place}</h3>
        </motion.div>
        {entry.role && (
          <motion.div className="tl-role" variants={itemV}>
            {entry.role}
          </motion.div>
        )}
        {entry.points && (
          <motion.ul className="tl-points" variants={itemV}>
            {entry.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </motion.ul>
        )}
        {entry.groups && entry.groups.map((g, i) => <Group key={i} group={g} />)}
      </div>
    </motion.div>
  )
}

export default function Resume({ lang }: { lang: 'en' | 'zh' }) {
  const data = RESUME[lang]
  return (
    <section className="resume" lang={lang}>
      <motion.h2
        className="resume-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {data.title}
      </motion.h2>
      <div className="timeline">
        {data.entries.map((e, i) => (
          <Entry key={i} entry={e} index={i} />
        ))}
      </div>
    </section>
  )
}
