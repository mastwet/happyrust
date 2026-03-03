import * as path from 'node:path';
import { defineConfig } from 'rspress/config';

const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1];
const base = process.env.GITHUB_ACTIONS === 'true' && repoName ? `/${repoName}/` : '/';

export default defineConfig({
  base,
  root: path.join(__dirname, 'docs'),
  title: 'HappyRust',
  icon: '/rspress-icon.png',
  logo: {
    light: '/rspress-light-logo.png',
    dark: '/rspress-dark-logo.png',
  },
  themeConfig: {
    socialLinks: [
      {
        icon: 'github',
        mode: 'link',
        content: 'https://github.com/web-infra-dev/rspress',
      },
    ],
    nav: [
      {
        text: '入门基础',
        link: '/getting-started',
        activeMatch: '^/(getting-started|basics)/',
        items: [
          {
            text: '入门指南',
            link: '/getting-started'
          },
          {
            text: '基础概念',
            link: '/basics'
          }
        ]
      },
      {
        text: '核心概念',
        link: '/ownership',
        activeMatch: '^/(ownership|structs-enums|error-handling|smart-pointers|patterns)/',
        items: [
          {
            text: '所有权系统',
            link: '/ownership'
          },
          {
            text: '结构体和枚举',
            link: '/structs-enums'
          },
          {
            text: '错误处理',
            link: '/error-handling'
          },
          {
            text: '模式与模式匹配',
            link: '/patterns'
          },
          {
            text: '智能指针',
            link: '/smart-pointers'
          }
        ]
      },
      {
        text: '高级特性',
        link: '/generics-traits',
        activeMatch: '^/(generics-traits|collections|modules-and-crates|oop)/',
        items: [
          {
            text: '泛型和特征',
            link: '/generics-traits'
          },
          {
            text: '集合类型',
            link: '/collections'
          },
          {
            text: '模块系统',
            link: '/modules-and-crates'
          },
          {
            text: '进一步认识 Cargo 和 Crates.io',
            link: '/modules-and-crates/advanced-cargo'
          },
          {
            text: '面向对象编程特性',
            link: '/oop'
          }
        ]
      },
      {
        text: '项目实践',
        link: '/projects',
        activeMatch: '^/projects/',
        items: [
          {
            text: '项目概览',
            link: '/projects'
          },
          {
            text: '猜数字游戏',
            link: '/projects/guessing-game'
          },
          {
            text: 'Minigrep 工具',
            link: '/projects/minigrep'
          },
          {
            text: '多线程 Web Server',
            link: '/projects/multithreaded-web-server'
          }
        ]
      },
      {
        text: '专业主题',
        link: '/concurrency',
        activeMatch: '^/(concurrency|advanced)/',
        items: [
          {
            text: '并发编程',
            link: '/concurrency',
            items: [
              {
                text: '无畏并发',
                link: '/concurrency/fearless-concurrency'
              },
              {
                text: '线程',
                link: '/concurrency/threads'
              },
              {
                text: '消息传递',
                link: '/concurrency/message-passing'
              },
              {
                text: '共享状态',
                link: '/concurrency/shared-state'
              }
            ]
          },
          {
            text: '高级主题',
            link: '/advanced'
          }
        ]
      },
      {
        text: '参考资料',
        link: '/appendix',
        activeMatch: '^/appendix/',
        items: [
          {
            text: '附录',
            link: '/appendix'
          }
        ]
      }
    ],
  },
});
