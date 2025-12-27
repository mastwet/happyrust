# Rust 关键字

Rust 语言中有一系列保留的关键字，这些关键字有特殊的含义，不能用作标识符（如变量名、函数名、结构体名等）。

## 关键字分类

Rust 关键字分为三类：

1. **严格关键字**：在任何上下文中都不能用作标识符
2. **弱关键字**：在特定上下文中有关键字含义
3. **保留关键字**：目前未使用但为将来保留

## 严格关键字

### 控制流

- `if` - 条件语句
- `else` - 条件语句的备选分支
- `match` - 模式匹配
- `case` - 在 match 分支中使用（已废弃，使用 `=>` 代替）
- `for` - 循环
- `while` - 条件循环
- `loop` - 无限循环
- `break` - 跳出循环
- `continue` - 继续下一次循环
- `return` - 从函数返回

```rust
fn example_control_flow() {
    if true {
        println!("true");
    } else {
        println!("false");
    }
    
    match 5 {
        1 => println!("one"),
        2 => println!("two"),
        _ => println!("other"),
    }
    
    for i in 0..5 {
        if i == 2 {
            continue;
        }
        println!("{}", i);
    }
    
    loop {
        break;
    }
}
```

### 类型系统

- `struct` - 定义结构体
- `enum` - 定义枚举
- `union` - 定义联合体
- `trait` - 定义特征
- `impl` - 实现特征或方法
- `type` - 类型别名
- `Self` - 当前类型的别名
- `self` - 方法接收者

```rust
struct Point {
    x: i32,
    y: i32,
}

trait Draw {
    fn draw(&self);
}

impl Draw for Point {
    fn draw(&self) {
        println!("Drawing point: ({}, {})", self.x, self.y);
    }
}

type Coordinate = (i32, i32);
```

### 所有权和生命周期

- `let` - 绑定变量
- `mut` - 可变绑定
- `ref` - 模式匹配中的引用
- `static` - 静态变量
- `const` - 常量
- `move` - 闭包捕获语义
- `'static` - 静态生命周期

```rust
fn example_ownership() {
    let mut x = 5;
    let y = &mut x;
    
    const MAX: i32 = 100;
    static GLOBAL: i32 = 42;
    
    let closure = move || x;
}
```

### 模块和可见性

- `mod` - 定义模块
- `use` - 导入模块或项
- `pub` - 公开可见性
- `crate` - crate 作用域
- `super` - 父模块
- `self` - 当前模块

```rust
mod my_module {
    pub fn public_function() {
        println!("Public function");
    }
    
    fn private_function() {
        println!("Private function");
    }
}

use my_module::public_function;
```

### 函数和方法

- `fn` - 定义函数
- `async` - 异步函数
- `await` - 等待异步操作
- `where` - 约束子句

```rust
async fn async_function() -> i32 {
    42
}

fn generic_function<T>(item: T) -> T
where
    T: Clone,
{
    item.clone()
}
```

### 错误处理

- `unsafe` - 不安全代码块
- `panic` - 触发 panic

```rust
fn example_error_handling() {
    unsafe {
        // 不安全代码
    }
    
    if false {
        panic!("This will panic!");
    }
}
```

### 模式匹配

- `match` - 模式匹配
- `if` - 条件匹配
- `let` - 模式匹配绑定
- `ref` - 引用模式
- `mut` - 可变模式

```rust
fn example_patterns() {
    let x = Some(5);
    
    match x {
        Some(ref mut y) => *y += 1,
        None => (),
    }
    
    if let Some(y) = x {
        println!("y = {}", y);
    }
}
```

### 宏

- `macro_rules` - 定义声明式宏

```rust
macro_rules! say_hello {
    () => {
        println!("Hello!");
    };
}
```

## 弱关键字

这些关键字在特定上下文中才有关键字含义：

- `macro` - 在宏定义中使用
- `async` - 在异步上下文中
- `await` - 在异步表达式中
- `dyn` - 动态分发特征对象

```rust
// dyn 作为弱关键字
fn example_dyn() {
    let obj: &dyn Draw = &Point { x: 0, y: 0 };
    obj.draw();
}
```

## 保留关键字

这些关键字目前未使用但为将来保留：

- `abstract`
- `become`
- `box`
- `do`
- `final`
- `macro`
- `override`
- `priv`
- `try`
- `typeof`
- `unsized`
- `virtual`
- `yield`

## 特殊标识符

虽然不是关键字，但这些标识符有特殊含义：

- `main` - 程序入口点
- `test` - 测试函数属性
- `bench` - 基准测试函数属性

```rust
#[test]
fn test_example() {
    assert_eq!(2 + 2, 4);
}
```

## 上下文关键字

在某些上下文中，这些词有特殊含义：

- `union` - 定义联合体
- `dyn` - 动态特征对象
- `impl` - 实现块

## 原始标识符

如果需要使用关键字作为标识符，可以使用原始标识符语法：

```rust
fn r#match() {
    println!("Function named 'match'");
}

fn main() {
    r#match();
    
    let r#let = 42;
    println!("let = {}", r#let);
}
```

## 最佳实践

1. **避免使用关键字**：除非绝对必要，否则不要使用关键字作为标识符
2. **使用原始标识符**：如果必须使用关键字，使用 `r#` 前缀
3. **保持一致性**：在项目中保持命名风格一致
4. **遵循惯例**：遵循 Rust 社区的命名惯例

## 注意事项

1. 关键字是大小写敏感的
2. 不同版本的 Rust 可能有不同的关键字
3. 某些关键字可能在特定上下文中才有效
4. 使用原始标识符可能影响代码可读性

了解这些关键字有助于编写更清晰、更符合 Rust 惯例的代码，同时避免命名冲突。