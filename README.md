# HappyRust 🦀

> 更适合入门的 Rust 编程教程 - 轻松学习 Rust 编程语言，从零开始掌握系统编程

[![Rust](https://img.shields.io/badge/Rust-000000?style=for-the-badge&logo=rust&logoColor=white)](https://www.rust-lang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Rspress](https://img.shields.io/badge/Rspress-1.40.2-FF6B6B?style=for-the-badge)](https://rspress.dev/)

## ✨ 特性

- 📚 **循序渐进的学习路径** - 从基础概念到高级特性，按照合理的学习顺序组织内容
- 💻 **丰富的实践示例** - 每个概念都配有实际可运行的代码示例
- 🇨🇳 **中文友好的解释** - 使用通俗易懂的中文解释复杂概念
- 🔍 **交互式学习体验** - 内置全文搜索功能，快速找到需要的内容
- 🎯 **完整的知识体系** - 覆盖 Rust 语言的所有核心概念
- 🔄 **持续更新维护** - 跟随 Rust 语言的发展，定期更新内容

## 🚀 快速开始

### 环境要求

- Node.js 16+ 
- pnpm 或 npm

### 安装依赖

```bash
# 使用 pnpm (推荐)
pnpm install

# 或使用 npm
npm install
```

### 启动开发服务器

```bash
# 使用 pnpm
pnpm dev

# 或使用 npm
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看网站

### 构建生产版本

```bash
# 使用 pnpm
pnpm build

# 或使用 npm
npm run build
```

### 预览生产构建

```bash
# 使用 pnpm
pnpm preview

# 或使用 npm
npm run preview
```

## 📖 内容结构

本教程包含以下主要模块：

### 🎓 入门基础
- [安装指南](./docs/getting-started/installation.md) - Rust 开发环境配置
- [Hello World](./docs/getting-started/hello-world.md) - 第一个 Rust 程序
- [Hello Cargo](./docs/getting-started/hello-cargo.md) - 使用 Cargo 包管理器
- [基础概念](./docs/basics/) - 变量、数据类型、函数等

### 🏗️ 核心概念
- [所有权系统](./docs/ownership/) - Rust 的核心特性
- [结构体和枚举](./docs/structs-enums/) - 自定义数据类型
- [错误处理](./docs/error-handling/) - Result 和 Panic
- [模式匹配](./docs/patterns/) - 强大的模式匹配机制
- [智能指针](./docs/smart-pointers/) - Box、Rc、RefCell 等

### 🚀 高级特性
- [泛型和特征](./docs/generics-traits/) - 代码复用和抽象
- [集合类型](./docs/collections/) - Vector、String、HashMap
- [模块系统](./docs/modules-and-crates/) - 代码组织和包管理
- [面向对象特性](./docs/oop/) - Rust 中的 OOP 概念

### ⚡ 专业主题
- [并发编程](./docs/concurrency/) - 线程、消息传递、共享状态
- [异步编程](./docs/concurrency/async-await.md) - async/await 语法
- [高级主题](./docs/advanced/) - 宏、FFI、unsafe Rust 等

### 🛠️ 项目实践
- [猜数字游戏](./docs/projects/guessing-game.md) - 简单的命令行游戏
- [Minigrep 工具](./docs/projects/minigrep.md) - 命令行文本搜索工具
- [多线程 Web 服务器](./docs/projects/multithreaded-web-server.md) - 实际的 Web 应用

## 🛠️ 技术栈

- **构建工具**: Rspress - 现代化的静态网站生成器
- **包管理**: pnpm/npm
- **语言**: TypeScript + Markdown
- **样式**: Rspress 内置主题

## 📝 贡献指南

欢迎对本教程提出改进建议！

1. Fork 本仓库
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 🙏 致谢

- 感谢 [Rust 官方文档](https://doc.rust-lang.org/book/) 提供的优秀内容
- 感谢 [Rspress](https://rspress.dev/) 提供的强大文档生成工具
- 感谢所有为 Rust 生态系统做出贡献的开发者们

## 🔗 相关链接

- [Rust 官方网站](https://www.rust-lang.org/)
- [Rust 官方文档](https://doc.rust-lang.org/)
- [Cargo 手册](https://doc.rust-lang.org/cargo/)
- [Rust 社区](https://users.rust-lang.org/)

---

> 让我们一起愉快地学习 Rust！🦀✨

## GitHub Pages

- Push to main triggers .github/workflows/deploy-pages.yml.
- This workflow builds static HTML and deploys to GitHub Pages.
- Enable Settings -> Pages -> Build and deployment -> Source: GitHub Actions.
- Site URL format: https://<your-github-username>.github.io/<repo-name>/.

