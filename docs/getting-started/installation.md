# 安装Rust

在本节中，我们将在你的系统上安装Rust开发环境。Rust官方提供了非常方便的安装工具`rustup`，它可以帮助我们管理Rust版本和工具链。

## 使用rustup安装

`rustup`是Rust的版本管理器，推荐使用它来安装Rust。它支持多个平台，包括Windows、macOS和Linux。

### 在Linux或macOS上安装

打开终端，运行以下命令：

```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

这个命令会下载一个脚本并执行它。按照屏幕上的提示进行操作即可。默认安装选项通常就足够了。

### 在Windows上安装

1. 访问 [https://rustup.rs/](https://rustup.rs/)
2. 下载`rustup-init.exe`
3. 运行下载的程序并按照提示进行安装

## 验证安装

安装完成后，打开一个新的终端窗口（或重新加载当前终端），运行以下命令验证安装：

```bash
rustc --version
cargo --version
```

你应该能看到类似这样的输出：

```
rustc 1.70.0 (90c541806 2023-05-31)
cargo 1.70.0 (7fe1d4bd1 2023-05-17)
```

## 安装组件

Rust安装包含了一些有用的组件，你可以通过以下命令查看已安装的组件：

```bash
rustup component list --installed
```

一些常用的组件包括：

- `rustc` - Rust编译器
- `cargo` - Rust包管理器和构建工具
- `rust-std` - Rust标准库
- `rustfmt` - 代码格式化工具
- `clippy` - Rust代码检查工具

你可以通过以下命令添加额外的组件：

```bash
rustup component add rustfmt clippy
```

## 配置开发环境

### VS Code配置

如果你使用VS Code作为开发环境，推荐安装以下扩展：

1. **rust-analyzer** - 提供代码补全、跳转定义、错误检查等功能
2. **CodeLLDB** - 用于调试Rust程序
3. **Better TOML** - 用于编辑Cargo.toml文件

安装步骤：
1. 打开VS Code
2. 按`Ctrl+Shift+X`打开扩展面板
3. 搜索并安装上述扩展

### 其他编辑器

- **IntelliJ IDEA**: 安装Rust插件
- **Vim/Neovim**: 使用rust-analyzer的LSP配置
- **Emacs**: 使用rust-mode和lsp-mode

## 更新Rust

Rust定期发布新版本，你可以通过以下命令更新到最新版本：

```bash
rustup update
```

## 卸载Rust

如果需要卸载Rust，运行：

```bash
rustup self uninstall
```

## 常见问题

### 网络问题

在某些地区，访问Rust官方资源可能会比较慢。你可以考虑：

1. 使用国内镜像源
2. 配置代理
3. 离线安装包

### 权限问题

如果在Linux/macOS上遇到权限问题，确保你的用户有权限写入安装目录。默认情况下，Rust会安装到用户主目录下的`.cargo`文件夹中。

### PATH环境变量

安装后，确保`~/.cargo/bin`（Linux/macOS）或`%USERPROFILE%\.cargo\bin`（Windows）已经添加到系统的PATH环境变量中。安装程序通常会自动完成这个步骤。

## 下一步

安装完成后，你就可以开始编写你的第一个Rust程序了！在下一节中，我们将创建一个经典的"Hello, World!"程序。

---

[← 返回入门指南](./index.md) | [第一个程序 →](./hello-world.md)