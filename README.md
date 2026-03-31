# Score Counter 积分计数器

一个用 Rust + Tauri v2 构建的桌面积分计数器，适合家教场景中鼓励学生使用。

![Tauri](https://img.shields.io/badge/Tauri-v2-blue)
![Rust](https://img.shields.io/badge/Rust-2021-orange)
![License](https://img.shields.io/badge/License-MIT-green)

## 功能

- **+1 按钮** — 点击加分，附带弹跳动画和彩色粒子特效
- **清零按钮** — 一键重置积分
- **原位编辑** — 鼠标悬停数字时出现铅笔图标，点击可直接修改分数
- **持久化存储** — 关闭程序后积分自动保存，下次打开时恢复

## 前置要求

- [Rust](https://www.rust-lang.org/tools/install) (1.70+)
- [Node.js](https://nodejs.org/) (18+)
- 系统 WebView2 运行时 (Windows 10/11 通常已预装)

## 开发

```bash
# 安装依赖
npm install

# 启动开发模式
npx tauri dev
```

## 构建

```bash
# 生成图标（首次构建前需要）
# 准备一张 1024x1024 的 PNG 图片，然后运行：
npx tauri icon path/to/icon.png

# 构建发布版本
npx tauri build
```

构建产物位于 `src-tauri/target/release/bundle/`。

## 项目结构

```
Score-Counter/
├── src/                  # 前端 (HTML/CSS/JS)
│   ├── index.html
│   ├── style.css
│   └── main.js
├── src-tauri/            # Rust 后端
│   ├── src/
│   │   ├── lib.rs        # Tauri 命令 (积分读写)
│   │   └── main.rs       # 入口
│   ├── Cargo.toml
│   ├── build.rs
│   └── tauri.conf.json
└── package.json
```

## License

[MIT](LICENSE)
