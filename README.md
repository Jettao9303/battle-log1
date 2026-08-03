# Battle Log 战陨录

创业失败案例库 —— 记录每一场败仗，让你在下一次出征前看清战场上的地雷。

## 项目简介

- **技术栈**: Next.js 14 + TypeScript + Tailwind CSS + shadcn/ui
- **内容**: 30+ 个真实创业失败案例（持续更新）
- **风格**: 暗色游戏化主题（Dark Loot-Drop Aesthetic）

## 本地开发

```bash
cd battle-log
npm install
npm run dev
```

访问 `http://localhost:3000`

## 部署到 Vercel（推荐）

### 方式一：Vercel CLI

```bash
# 安装 Vercel CLI
npm i -g vercel

# 登录
vercel login

# 部署（在项目根目录 battle-log/ 下）
cd battle-log
vercel --prod
```

### 方式二：GitHub 自动部署

1. 将 `battle-log/` 目录推送到 GitHub 仓库
2. 访问 [vercel.com](https://vercel.com)，点击 "Add New Project"
3. 导入你的 GitHub 仓库
4. Framework Preset 选择 **Next.js**
5. 点击 Deploy，等待自动构建完成

### 方式三：静态文件部署

项目已配置 `output: 'export'`，构建后会生成 `dist/` 目录，可直接部署到任何静态托管平台：

```bash
cd battle-log
npm run build
# dist/ 目录即为完整静态站点
```

## 内容更新流程

1. 在 `lib/data.ts` 中添加新案例数据
2. 运行 `npm run build` 重新构建
3. 重新部署

## 项目结构

```
battle-log/
├── app/              # Next.js App Router 页面
│   ├── page.tsx      # 首页（Hero + 案例列表）
│   ├── cases/        # 全部案例列表页
│   ├── case/[slug]/  # 案例详情页
│   └── about/        # 关于页面
├── components/       # React 组件
│   ├── Header.tsx
│   ├── Footer.tsx
│   └── CaseCard.tsx
├── lib/
│   └── data.ts       # 案例数据（30+ 种子案例）
└── dist/             # 静态构建输出（可直接部署）
```

## 设计系统

| 元素 | 值 |
|------|-----|
| 背景色 | `#0A0A0A` |
| 卡片色 | `#141414` |
| 暗金强调 | `#C9A227` |
| 危险/失败 | `#8B1E1E` / `#EF4444` |
| 边框 | `#2A2A2A` |
| 次要文字 | `#888888` |

## 许可证

MIT
