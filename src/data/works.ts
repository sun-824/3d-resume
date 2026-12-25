// 作品集数据（双语）。5 大板块 → 点击展开作品详情。
// 纯数据驱动：增删板块 / 作品只改本文件，Works.jsx 仅负责渲染。
//
// 板块字段：
//   id        唯一标识（用于 framer layoutId 共享元素动画）
//   no        编号 '01'…'05'
//   title     板块标题
//   tagline   索引行右侧一句话
//   items[]   扁平作品列表：{ name, meta?, tags?, link? }
//             点击 item 弹出全屏详情，可补充可选媒体/文案字段：
//             { image?, video?, year?, desc? }（缺省时媒体用占位、简介回退 meta/标签）
//   groups[]  分组作品（与 items 二选一）：{ heading, items: string[] }
//   awards[]  奖项 chip（可选）
//   footer    底部技术/备注一行（可选）

export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

export const WORKS: Record<'zh' | 'en', WorksLang> = {
  zh: {
    title: 'Works',
    closeLabel: '返回',
    openLabel: '展开作品',
    hint: '继续下滑',
    awardsLabel: '标签',
    visitLabel: '访问作品',
    detailPlaceholder: '作品介绍待补充——先占个位，细节回头慢慢写。',
    phImageLabel: '配图待补充',
    phButtonLabel: '暂无外链',
    countLabel: (n) => `${n} 件作品`,
    sections: [
      {
        id: 'ecommerce',
        no: '01',
        title: '电商视觉与数据',
        tagline: '像素级较真',
        items: [
          { name: '3C 商品主图 / 详情图素材', meta: '像素级编辑', tags: ['抠图', '排版', '条形码'], slug: 'product-imagery' },
          { name: '价格表与销售数据校验', meta: 'Excel 数据完整性', tags: ['公式核对', '口径待补充'], slug: 'data-checks' },
        ],
        footer: '目标区域外改动为 0 · 数据绝不擅自改动',
      },
      {
        id: 'comfyui',
        no: '02',
        title: 'ComfyUI 工作流',
        tagline: '从抠图换背景到完全生成',
        items: [
          { name: '电商主图全功能模板', meta: '已交付 · 实际应用中', tags: ['Qwen-Image', '可编辑中文层'], slug: 'comfyui-template' },
          { name: '提示词到工作流的搭建探索', meta: 'Agent 辅助搭建', tags: ['Copilot', 'MCP'], slug: 'prompt-to-workflow' },
        ],
        footer: '官方推荐工作流 · 8 步采样 · CFG=1',
      },
      {
        id: 'local-ai',
        no: '03',
        title: '本地 AI 系统',
        tagline: '骨架放云端，核心放本地',
        items: [
          { name: '出入境物品自动审核系统', meta: 'MVP + 27 条评测基线', tags: ['RAG', '评测集'], slug: 'customs-review' },
          { name: '本地大模型与知识库', meta: 'Ollama + Open WebUI', tags: ['Chroma', 'bge-m3', 'MCP'], slug: 'local-llm' },
          { name: '科技叙事监测', meta: '日报与突发告警', tags: ['算力', '半导体', '宏观'], slug: 'tech-narrative' },
        ],
        footer: '用哈希、跑分和评测集验证，不靠感觉',
      },
      {
        id: 'fde',
        no: '04',
        title: '工作流产品化',
        tagline: 'FDE 式交付',
        items: [
          { name: '审核网站最小 Harness 示范', meta: '规划中', tags: ['可交付', '可验证'], slug: 'harness-demo' },
          { name: '这座 3D 简历', meta: 'Q 版人物 + 滚动运镜', tags: ['React Three Fiber', '程序化建模'], slug: 'this-resume' },
        ],
        footer: '客户买的是可交付、可验证的 Harness，不只是框架',
      },
    ],
  },
  en: {
    title: 'Works',
    closeLabel: 'Back',
    openLabel: 'Explore',
    hint: 'Keep scrolling',
    awardsLabel: 'Tags',
    visitLabel: 'Visit site',
    detailPlaceholder: 'Write-up to come — placeholder for now.',
    phImageLabel: 'Image to come',
    phButtonLabel: 'No link yet',
    countLabel: (n) => `${n} works`,
    sections: [
      {
        id: 'ecommerce',
        no: '01',
        title: 'E-commerce Visuals & Data',
        tagline: 'Pixel-level precision',
        items: [
          { name: '3C product hero / detail imagery', meta: 'Pixel-level editing', tags: ['Cutout', 'Layout', 'Barcodes'], slug: 'product-imagery' },
          { name: 'Price-table & sales-data checks', meta: 'Excel data integrity', tags: ['Formula audit'], slug: 'data-checks' },
        ],
        footer: 'Zero changes outside the target area · data never silently altered',
      },
      {
        id: 'comfyui',
        no: '02',
        title: 'ComfyUI Workflows',
        tagline: 'From cutouts to full generation',
        items: [
          { name: 'Full-featured product hero template', meta: 'Delivered · in real use', tags: ['Qwen-Image', 'Editable text layer'], slug: 'comfyui-template' },
          { name: 'Prompt-to-workflow exploration', meta: 'Agent-assisted building', tags: ['Copilot', 'MCP'], slug: 'prompt-to-workflow' },
        ],
        footer: 'Official workflow · 8 steps · CFG=1',
      },
      {
        id: 'local-ai',
        no: '03',
        title: 'Local AI Systems',
        tagline: 'Skeleton in the cloud, core on local',
        items: [
          { name: 'Customs item review system', meta: 'MVP + 27-case baseline', tags: ['RAG', 'Eval set'], slug: 'customs-review' },
          { name: 'Local LLM & knowledge base', meta: 'Ollama + Open WebUI', tags: ['Chroma', 'bge-m3', 'MCP'], slug: 'local-llm' },
          { name: 'Tech-narrative monitoring', meta: 'Daily briefs & alerts', tags: ['Compute', 'Semiconductors', 'Macro'], slug: 'tech-narrative' },
        ],
        footer: 'Verified with hashes, benchmarks and eval sets',
      },
      {
        id: 'fde',
        no: '04',
        title: 'Workflow Productization',
        tagline: 'FDE-style delivery',
        items: [
          { name: 'Minimal review-site harness demo', meta: 'Planned', tags: ['Deliverable', 'Verifiable'], slug: 'harness-demo' },
          { name: 'This 3D résumé', meta: 'Q-style character + scroll camera', tags: ['React Three Fiber', 'Procedural modeling'], slug: 'this-resume' },
        ],
        footer: 'Clients buy a deliverable, verifiable harness — not just a framework',
      },
    ],
  },
}

// 板块配图（横向画廊每张卡片左侧的整高封面）。放到 public/works/covers/ 下。
// 缺图时左栏用大编号渐变占位，放入图片后自动点亮。
export const SECTION_COVERS: Record<string, string> = {}

// 统计一个板块的作品数（items 或 groups 求和），用于索引行 hover 显示
export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}
