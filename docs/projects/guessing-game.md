# 猜数字游戏

让我们通过实现一个猜数字游戏来实践 Rust 的基本概念。这个游戏会生成一个 1 到 100 之间的随机整数，然后让玩家尝试猜测这个数字。

## 创建新项目

首先使用 Cargo 创建一个新项目：

```bash
$ cargo new guessing_game
$ cd guessing_game
```

## 生成随机数

我们需要生成一个随机数让玩家来猜。Rust 标准库中没有随机数功能，但有一个高质量的 `rand` crate 可以使用。

在 `Cargo.toml` 文件中添加 `rand` 依赖：

```toml
[dependencies]
rand = "0.8.0"
```

现在在 `src/main.rs` 中编写代码：

```rust
use rand::Rng;
use std::cmp::Ordering;
use std::io;

fn main() {
    println!("猜数字游戏！");

    let secret_number = rand::thread_rng().gen_range(1..=100);

    println!("神秘数字是: {}", secret_number);

    println!("请输入你的猜测。");

    let mut guess = String::new();

    io::stdin()
        .read_line(&mut guess)
        .expect("读取输入失败");

    println!("你猜测的数字是: {}", guess);
}
```

## 比较猜测的数字

现在我们需要比较玩家猜测的数字和生成的随机数：

```rust
use rand::Rng;
use std::cmp::Ordering;
use std::io;

fn main() {
    println!("猜数字游戏！");

    let secret_number = rand::thread_rng().gen_range(1..=100);

    println!("请输入你的猜测。");

    loop {
        let mut guess = String::new();

        io::stdin()
            .read_line(&mut guess)
            .expect("读取输入失败");

        let guess: u32 = match guess.trim().parse() {
            Ok(num) => num,
            Err(_) => {
                println!("请输入一个有效的数字！");
                continue;
            }
        };

        println!("你猜测的数字是: {}", guess);

        match guess.cmp(&secret_number) {
            Ordering::Less => println!("太小了！"),
            Ordering::Greater => println!("太大了！"),
            Ordering::Equal => {
                println!("你猜对了！");
                break;
            }
        }
    }
}
```

## 完整代码

这是完整的猜数字游戏代码：

```rust
use rand::Rng;
use std::cmp::Ordering;
use std::io;

fn main() {
    println!("猜数字游戏！");

    let secret_number = rand::thread_rng().gen_range(1..=100);

    loop {
        println!("请输入你的猜测。");

        let mut guess = String::new();

        io::stdin()
            .read_line(&mut guess)
            .expect("读取输入失败");

        let guess: u32 = match guess.trim().parse() {
            Ok(num) => num,
            Err(_) => {
                println!("请输入一个有效的数字！");
                continue;
            }
        };

        println!("你猜测的数字是: {}", guess);

        match guess.cmp(&secret_number) {
            Ordering::Less => println!("太小了！"),
            Ordering::Greater => println!("太大了！"),
            Ordering::Equal => {
                println!("你猜对了！");
                break;
            }
        }
    }
}
```

## 运行游戏

使用以下命令运行游戏：

```bash
$ cargo run
```

示例游戏过程：

```
猜数字游戏！
请输入你的猜测。
50
你猜测的数字是: 50
太大了！
请输入你的猜测。
25
你猜测的数字是: 25
太小了！
请输入你的猜测。
37
你猜测的数字是: 37
你猜对了！
```

## 学到的概念

通过这个项目，我们实践了以下 Rust 概念：

1. **变量和可变性**：使用 `let` 和 `mut`
2. **数据类型**：字符串、数字
3. **函数**：`main` 函数
4. **循环**：`loop` 循环
5. **控制流**：`match` 表达式
6. **错误处理**：`Result` 类型和 `expect` 方法
7. **外部依赖**：使用 `rand` crate
8. **标准库使用**：`io` 模块处理输入

这个简单的项目涵盖了 Rust 的许多基础知识，是学习 Rust 的绝佳起点。