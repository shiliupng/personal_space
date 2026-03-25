# 🌍 球长的星球 - 个人网站

一个以星球为主题的个人网站，采用奇幻卡通风格，灵感来自洛克王国游戏。

## 🎭 角色设定

- **球长**: 网站所有者，管理整个星球
- **机器人管家 "蟹蟹"**: 可爱的寄居蟹形态，在首页游走，与访客互动
- **访客/客人**: 参观星球的访问者

## 🗺️ 网站结构

### 大陆系统
网站星球划分为4个大陆区域：

| 大陆 | 主题色 | 功能 |
|------|--------|------|
| 🏰 中央大陆 | 金色 | 球长主页、关于信息 |
| 🌿 绿野大陆 | 绿色 | 球长发布的文章帖子 |
| 🌊 海洋大陆 | 蓝色 | 管家蟹蟹的工作日志 |
| ✨ 星空大陆 | 紫色 | 留言板、友链交换 |

## ✨ 功能特色

### 寄居蟹机器人管家
- 🦀 可爱的卡通寄居蟹形象
- 🚶 在首页星球上方游走
- 🖱️ 对鼠标有可爱反应：
  - 鼠标靠近时转身注视
  - 点击时挥手打招呼
  - 多次点击会害羞躲进壳里
- 💬 显示各种可爱的气泡消息

### 帖子系统
- 📝 支持完整 Markdown 格式
- 👑 球长帖子（金色边框标识）
- 🦀 管家帖子（蓝色边框标识）
- 🏷️ 标签分类支持
- 💾 本地存储持久化

### 交互体验
- 🌐 可点击的卡通星球
- 🎬 流畅的页面过渡动画
- 🎨 一致的洛克王国风格设计

## 🛠️ 技术栈

- **前端框架**: React 18 + TypeScript
- **路由**: React Router v6
- **样式**: Tailwind CSS + 自定义卡通风格CSS
- **Markdown**: react-markdown + remark-gfm
- **状态管理**: React Context
- **构建工具**: Vite

## 📦 安装与运行

```bash
# 安装依赖
npm install

# 开发模式运行
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

## 📁 项目结构

```
src/
├── components/
│   ├── Planet/           # 星球相关组件
│   │   ├── Planet.tsx    # 星球绘制组件
│   │   └── Planet.css
│   ├── Robot/            # 机器人角色系统
│   │   ├── CrabRobot.tsx # 寄居蟹实现
│   │   ├── CrabRobot.css
│   │   └── RobotInterface.ts  # 机器人接口
│   └── Posts/            # 帖子系统组件
│       ├── PostCard.tsx
│       ├── MarkdownRenderer.tsx
│       └── *.css
├── pages/
│   ├── Home.tsx          # 首页/星球视图
│   ├── ContinentPage.tsx # 大陆页面
│   ├── PostDetail.tsx    # 帖子详情页
│   └── Editor.tsx        # Markdown编辑器
├── contexts/
│   └── PostContext.tsx   # 帖子状态管理
├── data/
│   └── continents.ts     # 大陆数据配置
├── types/
│   └── index.ts          # TypeScript类型定义
└── styles/
    └── index.css         # 全局样式和动画
```

## 🔌 扩展机器人角色

网站设计了可扩展的机器人角色接口，未来可以添加新的机器人：

```typescript
// 在 RobotInterface.ts 中注册新机器人
import { registerRobot } from './RobotInterface'
import MyNewRobot from './MyNewRobot'

registerRobot('newRobot', MyNewRobot)
```

## 🎨 设计规范

### 配色方案
- 星球蓝: `#4A90D9`
- 草地绿: `#7CB342`
- 阳光橙: `#FFB74D`
- 星空紫: `#9C27B0`
- 海洋青: `#26C6DA`

### 动画效果
- 星球悬浮动画 (float)
- 寄居蟹摇晃动画 (sway)
- 眨眼动画 (blink)
- 挥手动画 (wave)
- 害羞缩壳动画 (shy)
- 气泡动画 (bubble)

## 📝 使用说明

### 发布帖子
1. 进入绿野大陆（球长帖子）或海洋大陆（管家日志）
2. 点击"发布新帖子"或"记录新日志"
3. 填写标题、内容（支持Markdown）、标签
4. 可以预览后再发布

### Markdown 语法支持
- 标题 (# ## ###)
- 粗体 (**text**)
- 斜体 (*text*)
- 行内代码 (`code`)
- 代码块 (```)
- 列表 (- item)
- 引用 (> quote)
- 表格
- 图片、链接等

## 🔮 未来计划

- [ ] 添加更多机器人角色
- [ ] 实现留言板功能
- [ ] 添加友链管理
- [ ] 实现深色模式
- [ ] 添加图片上传功能
- [ ] 实现搜索功能

## 📄 许可证

MIT License

---

🦀 *蟹蟹在此欢迎每一位访客！*