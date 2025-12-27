# Hello, Cargo!

Cargo是Rust的构建系统和包管理器。大多数Rust开发者使用这个工具来管理他们的Rust项目，因为Cargo为你处理了许多任务，比如构建代码、下载代码所依赖的库，以及构建这些库。（我们将代码需要的库称为**依赖**。）

最简单的Rust程序，比如我们目前编写的"Hello, World!"，没有任何依赖。如果我们使用Cargo构建"Hello, World!"项目，它只会使用Cargo中处理构建代码的部分。随着你编写更复杂的Rust程序，你将添加依赖，如果你开始使用Cargo的项目，添加依赖将变得容易得多。

因为绝大多数Rust项目都使用Cargo，本书的其余部分假设你也使用Cargo。如果你在"安装"一节中讨论的官方安装程序安装了Rust，那么Cargo会随Rust一起安装。如果你通过其他方式安装了Rust，可以通过在终端中输入以下命令来检查是否安装了Cargo：

```bash
$ cargo --version
```

如果你看到版本号，说明你已经安装了！如果你看到错误，比如`command not found`，请查看你的安装方法的文档来确定如何单独安装Cargo。

## 使用Cargo创建项目

让我们使用Cargo创建一个新项目，看看它与我们原来的"Hello, World!"项目有何不同。导航回你的`projects`目录（或者你决定存储代码的任何地方）。然后，在任何操作系统上，运行以下命令：

```bash
$ cargo new hello_cargo
$ cd hello_cargo
```

第一个命令创建了一个名为`hello_cargo`的新目录和项目。我们将项目命名为`hello_cargo`，Cargo在同名的目录中创建其文件。

进入`hello_cargo`目录并列出文件。你会看到Cargo为我们生成了两个文件和一个目录：一个`Cargo.toml`文件和一个`src`目录，里面有一个`main.rs`文件。

它还初始化了一个新的Git仓库以及一个`.gitignore`文件。如果你在现有的Git仓库中运行`cargo new`，则不会生成Git文件；你可以使用`cargo new --vcs=git`覆盖此行为。

> **注意**：Git是一个常见的版本控制系统。你可以通过使用`--vcs`标志更改`cargo new`以使用不同的版本控制系统或无版本控制系统。运行`cargo new --help`查看可用选项。

打开你选择的文本编辑器中的`Cargo.toml`。它应该看起来类似于列表1-2中的代码。

**文件名：Cargo.toml**

```toml
[package]
name = "hello_cargo"
version = "0.1.0"
edition = "2024"

[dependencies]
```

这个文件使用[TOML](https://toml.io/)（Tom's Obvious, Minimal Language）格式，这是Cargo的配置格式。

第一行，`[package]`，是一个节标题，表示接下来的语句是配置一个包。随着我们向这个文件添加更多信息，我们将添加其他节。

接下来的三行收集了Cargo编译你的程序所需的配置信息：名称、版本和要使用的Rust版本。我们将在附录E中讨论`edition`键。

最后一行，`[dependencies]`，是你列出项目任何依赖的开始节。在Rust中，代码包被称为**crate**。我们这个项目不需要任何其他crate，但我们在第2章的第一个项目中会需要，所以届时我们会使用这个依赖节。

现在打开`src/main.rs`看看：

**文件名：src/main.rs**

```rust
fn main() {
    println!("Hello, world!");
}
```

Cargo为我们生成了一个"Hello, world!"程序，就像我们在列表1-1中编写的那样！到目前为止，我们的项目与Cargo生成的项目之间的区别在于Cargo将代码放在了`src`目录中，而我们在顶级目录中有了一个`Cargo.toml`配置文件。

Cargo期望你的源文件位于`src`目录内。顶级项目目录仅用于README文件、许可证信息、配置文件以及与代码无关的任何其他内容。使用Cargo可以帮助你组织项目。一切都有其位置，一切都在其位上。

如果你开始了一个不使用Cargo的项目，就像我们对"Hello, World!"项目所做的那样，你可以将其转换为使用Cargo的项目。将项目代码移动到`src`目录中并创建一个适当的`Cargo.toml`文件。获取该`Cargo.toml`文件的一个简单方法是运行`cargo init`，它将自动为你创建。

## 构建和运行Cargo项目

现在让我们看看当我们使用Cargo构建和运行"Hello, world!"程序时有什么不同！从你的`hello_cargo`目录中，通过输入以下命令构建你的项目：

```bash
$ cargo build
   Compiling hello_cargo v0.1.0 (file:///projects/hello_cargo)
    Finished dev [unoptimized + debuginfo] target(s) in 2.85 secs
```

这个命令在`target/debug/hello_cargo`（或在Windows上是`target\debug\hello_cargo.exe`）中创建一个可执行文件，而不是在当前目录中。因为默认构建是调试构建，Cargo将二进制文件放在名为`debug`的目录中。你可以使用以下命令运行可执行文件：

```bash
$ ./target/debug/hello_cargo # 或在Windows上是 .\target\debug\hello_cargo.exe
Hello, world!
```

如果一切顺利，应该会向终端打印`Hello, world!`。第一次运行`cargo build`也会导致Cargo在顶级目录创建一个新文件：`Cargo.lock`。这个文件跟踪项目中依赖的确切版本。这个项目没有依赖，所以文件有点稀疏。你永远不需要手动更改这个文件；Cargo为你管理其内容。

我们刚刚使用`cargo build`构建了一个项目，并使用`./target/debug/hello_cargo`运行了它，但我们也可以使用`cargo run`在一个命令中编译代码然后运行生成的可执行文件：

```bash
$ cargo run
    Finished dev [unoptimized + debuginfo] target(s) in 0.0 secs
     Running `target/debug/hello_cargo`
Hello, world!
```

使用`cargo run`比记住运行`cargo build`然后使用二进制文件的整个路径更方便，所以大多数开发者使用`cargo run`。

注意到这次我们没有看到表明Cargo正在编译`hello_cargo`的输出。Cargo发现文件没有更改，所以没有重新构建，只是运行了二进制文件。如果你修改了源代码，Cargo会在运行之前重新构建项目，你会看到这个输出：

```bash
$ cargo run
   Compiling hello_cargo v0.1.0 (file:///projects/hello_cargo)
    Finished dev [unoptimized + debuginfo] target(s) in 0.33 secs
     Running `target/debug/hello_cargo`
Hello, world!
```

Cargo还提供了一个名为`cargo check`的命令。这个命令快速检查你的代码以确保它能编译，但不产生可执行文件：

```bash
$ cargo check
   Checking hello_cargo v0.1.0 (file:///projects/hello_cargo)
    Finished dev [unoptimized + debuginfo] target(s) in 0.32 secs
```

为什么不想要可执行文件？通常，`cargo check`比`cargo build`快得多，因为它跳过了产生可执行文件的步骤。如果你在编写代码时持续检查你的工作，使用`cargo check`将加速让你知道项目是否仍在编译的过程。因此，许多Rustacean在编写程序时定期运行`cargo check`，确保它能编译。然后当他们准备好使用可执行文件时运行`cargo build`。

让我们总结一下到目前为止我们学到的关于Cargo的知识：

- 我们可以使用`cargo new`创建项目
- 我们可以使用`cargo build`构建项目
- 我们可以使用`cargo run`在一个步骤中构建和运行项目
- 我们可以使用`cargo check`在不产生二进制文件的情况下构建项目以检查错误
- Cargo不是将构建结果保存在与代码相同的目录中，而是保存在`target/debug`目录中

使用Cargo的另一个优点是，无论你使用哪种操作系统，命令都是相同的。所以，此时，我们将不再为Linux和macOS与Windows提供具体说明。

## 为发布构建

当你的项目最终准备好发布时，你可以使用`cargo build --release`用优化编译它。这个命令将在`target/release`而不是`target/debug`中创建可执行文件。优化使你的Rust代码运行更快，但打开它们会延长程序编译所需的时间。这就是为什么有两种不同的配置文件：一种用于开发，当你想要快速且经常重新构建时；另一种用于构建你将给用户的最终程序，该程序不会被重复构建并且将尽可能快地运行。如果你正在基准测试代码的运行时间，请确保运行`cargo build --release`并使用`target/release`中的可执行文件进行基准测试。

## Cargo作为约定

对于简单项目，Cargo相对于只使用`rustc`并没有提供太多价值，但随着你的程序变得更加复杂，它将证明其价值。一旦程序增长到多个文件或需要依赖，让Cargo协调构建会容易得多。

即使`hello_cargo`项目很简单，它现在使用了你在Rust职业生涯的其余部分将使用的许多真实工具。事实上，要处理任何现有项目，你可以使用以下命令使用Git检出代码，更改为该项目的目录，然后构建：

```bash
$ git clone example.org/someproject
$ cd someproject
$ cargo build
```

有关Cargo的更多信息，请查看[其文档](https://doc.rust-lang.org/cargo/)。

## 总结

你已经在你的Rust旅程中取得了伟大的开始！在本章中，你已经学会了如何：

- 使用`rustup`安装最新的稳定版Rust
- 更新到更新的Rust版本
- 打开本地安装的文档
- 使用`rustc`直接编写和运行"Hello, world!"程序
- 使用Cargo的约定创建和运行新项目

这是构建更重要的程序以习惯于阅读和编写Rust代码的好时机。所以，在第2章中，我们将构建一个猜谜游戏程序。如果你宁愿先学习常见编程概念在Rust中如何工作，请参见第3章，然后返回第2章。

---

[← 返回入门指南](./index.md)