# 校园资讯专访内容社区模块 —— 前端笔试交付文档

本项目为"资讯专访"移动端内容社区模块的前端实现，严格基于 **Uni-app + Vue3 (Composition API) + Pinia + Sass** 技术栈进行组件化开发。视觉与交互层面遵循*蓝白轻拟态校园社区风格*规范，全面打通了数据的动态流转，拒绝业务数据硬编码。

---

## 一、项目运行方式

本项目采用标准的 npm 包管理与 Uni-app CLI/HBuilderX 规范。请确保本地开发环境已安装 Node.js（建议 v16+ 或 v18+）。

### 1. 安装项目依赖

在项目根目录下打开终端，执行以下命令安装声明依赖：

```bash
npm install
```

### 2. 运行项目

支持多种平台运行，推荐使用 H5 方式进行开发预览：

```bash
# H5 开发预览（推荐）
npm run dev:h5

# 微信小程序
npm run dev:mp-weixin

# 支付宝小程序
npm run dev:mp-alipay

# 其他平台...
```

### 3. 项目构建

```bash
# H5 构建
npm run build:h5

# 微信小程序构建
npm run build:mp-weixin
```

---

## 二、项目技术栈

| 技术 | 说明 |
|------|------|
| Uni-app | 跨平台应用开发框架 |
| Vue 3 | 渐进式 JavaScript 框架（Composition API） |
| Pinia | Vue 状态管理库 |
| Sass | CSS 预处理器 |
| @dcloudio/uni-ui | Uni-app 官方 UI 组件库 |

---

## 三、项目结构

```
my-campus-community/
├── src/
│   ├── components/          # 公共组件
│   │   ├── ArticleCard.vue      # 文章卡片组件
│   │   ├── CategoryGrid.vue      # 分类网格组件
│   │   ├── CommentList.vue       # 评论列表组件
│   │   ├── EmptyState.vue        # 空状态组件
│   │   ├── NewsBanner.vue        # 新闻轮播组件
│   │   ├── NotificationCard.vue  # 通知卡片组件
│   │   ├── PublishButton.vue     # 发布按钮组件
│   │   ├── SearchBar.vue         # 搜索栏组件
│   │   ├── SkeletonCard.vue      # 骨架屏组件
│   │   └── ToastMessage.vue      # Toast 消息组件
│   ├── pages/               # 页面文件
│   │   ├── index/           # 首页
│   │   ├── detail/          # 动态详情页
│   │   ├── message/          # 消息中心
│   │   ├── profile/          # 个人中心
│   │   └── publish/          # 发布页面
│   ├── static/               # 静态资源
│   │   └── tabbar/           # TabBar 图标
│   ├── store/                # Pinia 状态管理
│   │   └── community.js      # 社区数据状态
│   ├── styles/               # 样式文件
│   │   └── variables.scss    # 全局样式变量
│   ├── App.vue               # 应用入口
│   ├── main.js               # 主入口文件
│   ├── pages.json            # 页面路由配置
│   └── manifest.json         # 应用配置
├── package.json
└── vite.config.js
```

---

## 四、功能模块

### 4.1 首页（首页）

- **新闻轮播**：顶部 Banner 展示校园热点资讯
- **分类导航**：支持 8 大内容分类（全部、校园心声、校园八卦、女生专区、男生专区、小众冷知识、二次元专区、校园领导专区）
- **文章卡片流**：瀑布流展示校园动态内容
- **搜索功能**：支持关键词搜索、搜索历史记录、搜索建议
- **发布入口**：悬浮发布按钮，快速发布新鲜事

### 4.2 动态详情页

- 文章完整内容展示
- 点赞、评论、浏览量统计
- 嵌套评论系统，支持回复功能
- 文章分类与标签展示

### 4.3 发布页面

- 支持发布校园新鲜事
- 动态选择分类
- 添加标签功能
- 封面图上传

### 4.4 消息中心

- 通知消息列表
- 互动消息（点赞、评论、回复提醒）
- 系统通知展示

### 4.5 个人中心

- 用户头像与昵称展示
- 我的发布内容管理
- 点赞记录
- 设置功能

---

## 五、数据状态管理

项目使用 **Pinia** 进行状态管理，核心状态（`src/store/community.js`）包括：

- **categories**：内容分类列表
- **articles**：动态文章数据
- **comments**：评论与回复数据
- **currentCategory**：当前选中的分类

支持的操作：分类切换、文章点赞、评论添加/删除、动态发布/删除等。

---

## 六、界面设计规范

- **风格**：蓝白轻拟态校园社区风格
- **主色调**：蓝色 #2F6BFF
- **背景色**：浅灰白 #F7F8FA / #F8F8F8
- **文字色**：深色 #111111 / 中灰 #666666 / 浅灰 #999999
- **圆角规范**：卡片圆角 16rpx，按钮圆角 30rpx
- **阴影**：轻量级卡片阴影 `0 10rpx 20rpx rgba(0,0,0,0.05)`

---

## 七、页面预览

| 页面 | 路径 | 说明 |
|------|------|------|
| 校园社区首页 | `/pages/index/index` | 主页轮播 + 分类 + 文章流 |
| 动态详情 | `/pages/detail/detail` | 文章内容与评论区 |
| 发布新鲜事 | `/pages/publish/publish` | 发布新动态 |
| 消息中心 | `/pages/message/message` | 通知与消息 |
| 个人中心 | `/pages/profile/profile` | 用户信息与设置 |

---

## 八、组件说明

本项目包含以下 10 个公共组件，均位于 `src/components/` 目录下：

| 组件名称 | 文件路径 | 功能说明 |
|----------|----------|----------|
| **NewsBanner** | `NewsBanner.vue` | 新闻轮播 Banner 组件，支持自动轮播与手动切换 |
| **CategoryGrid** | `CategoryGrid.vue` | 分类网格导航组件，展示 8 大内容分类频道 |
| **ArticleCard** | `ArticleCard.vue` | 文章卡片组件，支持点赞、删除、跳转详情 |
| **CommentList** | `CommentList.vue` | 评论列表组件，支持嵌套回复展示 |
| **PublishButton** | `PublishButton.vue` | 悬浮发布按钮组件，固定在页面右下角 |
| **SearchBar** | `SearchBar.vue` | 搜索栏组件，支持聚焦、搜索、取消操作 |
| **NotificationCard** | `NotificationCard.vue` | 通知卡片组件，展示消息通知内容 |
| **EmptyState** | `EmptyState.vue` | 空状态组件，无数据时显示友好提示 |
| **SkeletonCard** | `SkeletonCard.vue` | 骨架屏组件，页面加载时显示占位动画 |
| **ToastMessage** | `ToastMessage.vue` | Toast 消息组件，支持 success/error/warning/info 四种类型 |

### 组件使用示例

```vue
<!-- 引入组件 -->
import NewsBanner from '@/components/NewsBanner.vue';
import ArticleCard from '@/components/ArticleCard.vue';
import EmptyState from '@/components/EmptyState.vue';
import SkeletonCard from '@/components/SkeletonCard.vue';
import ToastMessage from '@/components/ToastMessage.vue';

<!-- 使用组件 -->
<NewsBanner />
<ArticleCard :article="item" />
<EmptyState message="暂无数据" />
<SkeletonCard />
<ToastMessage 
  :visible="showToast" 
  message="操作成功" 
  type="success" 
  @update:visible="showToast = $event" 
/>
```

---

## 九、Mock 数据说明

项目使用 Pinia 状态管理（`src/store/community.js`）存储所有 Mock 数据，数据结构如下：

### 9.1 文章数据 (articles)

```javascript
{
  id: String,           // 文章唯一标识，如 'art_101'
  title: String,        // 文章标题
  summary: String,      // 文章摘要/正文内容
  categoryId: String,   // 所属分类 ID
  cover: String,        // 封面图片 URL
  createTime: String,   // 发布时间，如 '10分钟前'
  views: Number,        // 浏览量
  commentCount: Number, // 评论数量
  likeCount: Number,    // 点赞数量
  isLiked: Boolean,     // 当前用户是否点赞
  tags: Array<String>,  // 标签数组
  user: {               // 发布用户信息
    nickname: String,   // 用户昵称
    avatar: String      // 用户头像 URL
  }
}
```

### 9.2 分类数据 (categories)

```javascript
{
  id: String,           // 分类唯一标识
  name: String,        // 分类名称
  icon: String         // 分类图标名称
}
```

### 9.3 评论数据 (comments)

```javascript
{
  id: String,           // 评论唯一标识
  nickname: String,     // 评论者昵称
  avatar: String,       // 评论者头像
  content: String,      // 评论内容
  time: String,         // 评论时间
  replies: Array<{      // 回复列表
    id: String,
    nickname: String,
    replyTo: String,    // 回复目标用户
    content: String,
    time: String
  }>
}
```

### 9.4 通知数据 (notifications)

```javascript
{
  id: String,           // 通知唯一标识
  senderName: String,   // 发送者名称
  avatar: String,       // 发送者头像
  actionText: String,   // 动作描述，如 '赞了你的动态'
  quoteText: String,    // 引用的内容（如被点赞的动态标题）
  time: String,         // 通知时间
  type: String          // 通知类型：like/comment/reply/audit
}
```

### 9.5 数据流转

- 所有数据存储在 Pinia Store 中，通过 `useCommunityStore()` 调用
- 支持数据的动态添加、修改、删除操作
- 使用 `uni.getStorageSync()` / `uni.setStorageSync()` 实现本地持久化

---

## 十、本次开发内容说明

### 10.1 已完成模块

| 模块 | 功能点 | 状态 |
|------|--------|------|
| **首页模块** | 顶部标题栏、Banner 宣传区域、分类导航区、内容推荐流、固定投稿入口、下拉刷新 | ✅ 已完成 |
| **分类频道** | 校园心声、校园八卦、女生专区、男生专区、小众冷知识、二次元专区、校园领导专区 | ✅ 已完成 |
| **内容详情** | 文章详情展示、评论列表、点赞交互、浏览量展示 | ✅ 已完成 |
| **投稿发布** | 投稿表单、图片上传（最多3张）、分类选择、匿名投稿、草稿保存 | ✅ 已完成 |
| **搜索模块** | 内容搜索、热门搜索、搜索历史、联想搜索 | ✅ 已完成 |
| **消息通知** | 评论回复通知、点赞通知、投稿审核通知、通知列表 | ✅ 已完成 |

### 10.2 新增组件

| 组件 | 说明 |
|------|------|
| **SkeletonCard.vue** | 骨架屏加载组件，提供数据加载中的占位动画效果 |
| **ToastMessage.vue** | Toast 消息提示组件，支持多种类型（success/error/warning/info）的轻量提示 |

### 10.3 技术实现要点

1. **组件化开发**：所有 UI 单元均拆分为独立组件，遵循单一职责原则
2. **状态管理**：使用 Pinia 集中管理应用状态，支持数据的响应式更新
3. **本地存储**：搜索历史、草稿数据使用 `uni.getStorageSync` 实现持久化
4. **交互反馈**：点赞、评论、删除等操作均提供完整的用户反馈

---

## 十一、注意事项

1. 本项目为移动端适配设计，推荐使用 H5 或微信小程序进行预览
2. 部分功能需要运行在真机或开发者工具中才能完整体验
3. 项目中的用户头像和图片使用了 Unsplash 和 DiceBear API 的示例图片
4. 数据状态存储使用了 `uni.getStorageSync`，支持本地持久化

---