# 猜数字游戏

让我们通过一个简单的猜数字游戏来学习 Rust 的基础知识！

## 创建新项目

首先，使用 Cargo 创建一个新项目：

```bash
$ cargo new guessing_game
$ cd guessing_game
```

## 游戏规则

程序会生成一个 1 到 100 之间的随机整数，然后提示玩家输入猜测值。程序会告诉玩家猜测是太低还是太高，直到猜对为止。

## 获取用户输入

在 `src/main.rs` 中，我们先编写获取用户输入的代码：

```rust
use std::io;

fn main() {
    println!("猜数字游戏！");

    println!("请输入你的猜测：");

    let mut guess = String::new();

    io::stdin()
        .read_line(&mut guess)
        .expect("读取输入失败");

    println!("你的猜测是：{guess}");
}
```

### 代码解释

- `use std::io;` - 导入标准库的输入输出模块
- `let mut guess = String::new();` - 创建一个可变的空字符串变量
- `io::stdin().read_line(&mut guess)` - 读取用户输入到 guess 变量
- `.expect("读取输入失败")` - 处理可能的错误

## 生成随机数

我们需要使用 `rand` crate 来生成随机数。首先在 `Cargo.toml` 文件中添加依赖：

```toml
[dependencies]
rand = "0.8.5"
```

然后更新代码生成随机数：

```rust
use std::io;
use rand::Rng;

fn main() {
    println!("猜数字游戏！");

    let secret_number = rand::thread_rng().gen_range(1..=100);

    loop {
        println!("请输入你的猜测：");

        let mut guess = String::new();

        io::stdin()
            .read_line(&mut guess)
            .expect("读取输入失败");

        // 将字符串转换为数字
        let guess: u32 = match guess.trim().parse() {
            Ok(num) => num,
            Err(_) => {
                println!("请输入一个数字！");
                continue;
            }
        };

        println!("你的猜测是：{guess}");

        // 比较猜测和秘密数字
        match guess.cmp(&secret_number) {
            std::cmp::Ordering::Less => println!("太小了！"),
            std::cmp::Ordering::Greater => println!("太大了！"),
            std::cmp::Ordering::Equal => {
                println!("你猜对了！");
                break;
            }
        }
    }
}
```

### 新增概念

- `use rand::Rng;` - 导入随机数生成器的 trait
- `rand::thread_rng().gen_range(1..=100)` - 生成 1 到 100 之间的随机数
- `loop { ... }` - 创建一个无限循环
- `guess.trim().parse()` - 将字符串转换为数字
- `match guess.cmp(&secret_number)` - 比较两个数字
- `break;` - 退出循环

## 运行游戏

现在可以运行你的猜数字游戏了：

```bash
$ cargo run
```

示例输出：

```
猜数字游戏！
请输入你的猜测：
50
你的猜测是：50
太大了！
请输入你的猜测：
25
你的猜测是：25
太小了！
请输入你的猜测：
37
你的猜测是：37
你猜对了！
```

## 总结

通过这个简单的项目，你学会了：

- 使用 `let` 创建变量
- 使用 `mut` 使变量可变
- 使用 `loop` 和 `break` 控制循环
- 使用 `match` 处理多种情况
- 使用外部 crate（rand）
- 基本的错误处理

这些都是 Rust 编程的基础概念，后续章节会深入探讨这些内容。