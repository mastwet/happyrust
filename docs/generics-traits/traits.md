# 特征

特征(Traits)定义了Rust中类型应该具有的行为。它们类似于其他语言中的接口，但提供了更强大和灵活的功能。特征让你能够定义共享行为，并确保类型实现了特定的方法。

## 定义特征

特征定义了一组方法签名，类型可以实现这些方法来获得特定的行为。

```rust
pub trait Summary {
    fn summarize(&self) -> String;
}
```

这里定义了一个名为`Summary`的特征，它要求实现该特征的类型必须有一个`summarize`方法，该方法接受`&self`并返回一个`String`。

## 为类型实现特征

我们可以为自定义类型实现特征：

```rust
pub struct NewsArticle {
    pub headline: String,
    pub location: String,
    pub author: String,
    pub content: String,
}

pub struct SocialPost {
    pub username: String,
    pub content: String,
    pub reply: bool,
    pub repost: bool,
}

impl Summary for NewsArticle {
    fn summarize(&self) -> String {
        format!("{}, by {} ({})", self.headline, self.author, self.location)
    }
}

impl Summary for SocialPost {
    fn summarize(&self) -> String {
        format!("{}: {}", self.username, self.content)
    }
}
```

## 使用实现特征的类型

一旦类型实现了特征，我们就可以调用该特征的方法：

```rust
use aggregator::{SocialPost, Summary};

fn main() {
    let post = SocialPost {
        username: String::from("horse_ebooks"),
        content: String::from("of course, as you probably already know, people"),
        reply: false,
        repost: false,
    };

    println!("1 new social post: {}", post.summarize());
}
```

## 默认实现

特征可以为方法提供默认实现：

```rust
pub trait Summary {
    fn summarize(&self) -> String {
        String::from("(Read more...)")
    }
}
```

实现类型可以选择使用默认实现或提供自己的实现：

```rust
impl Summary for NewsArticle {} // 使用默认实现

impl Summary for SocialPost {
    fn summarize(&self) -> String {
        format!("{}: {}", self.username, self.content)
    }
}
```

### 调用其他特征方法

默认实现可以调用特征中的其他方法：

```rust
pub trait Summary {
    fn summarize_author(&self) -> String;

    fn summarize(&self) -> String {
        format!("(Read more from {}...)", self.summarize_author())
    }
}

impl Summary for SocialPost {
    fn summarize_author(&self) -> String {
        format!("@{}", self.username)
    }
}
```

## 特征作为参数

特征可以用于函数参数，使函数接受任何实现了该特征的类型：

### impl Trait语法

```rust
pub fn notify(item: &impl Summary) {
    println!("Breaking news! {}", item.summarize());
}
```

### 特征约束语法

```rust
pub fn notify<T: Summary>(item: &T) {
    println!("Breaking news! {}", item.summarize());
}
```

这两种语法有不同的用途：
- `impl Trait`适用于简单情况，更简洁
- `T: Trait`适用于复杂情况，更灵活

### 多个特征约束

可以使用`+`语法指定多个特征：

```rust
pub fn notify(item: &(impl Summary + Display)) {
    println!("Breaking news! {}", item.summarize());
}

// 或使用特征约束
pub fn notify<T: Summary + Display>(item: &T) {
    println!("Breaking news! {}", item.summarize());
}
```

### where子句

对于复杂的特征约束，可以使用`where`子句提高可读性：

```rust
fn some_function<T, U>(t: &T, u: &U) -> i32
where
    T: Display + Clone,
    U: Clone + Debug,
{
    // 函数体
}
```

## 返回实现特征的类型

函数可以返回实现特定特征的类型：

```rust
fn returns_summarizable() -> impl Summary {
    SocialPost {
        username: String::from("horse_ebooks"),
        content: String::from("of course, as you probably already know, people"),
        reply: false,
        repost: false,
    }
}
```

注意：使用`impl Trait`返回类型时，只能返回单一具体类型，不能根据条件返回不同类型。

## 条件方法实现

可以为泛型类型有条件地实现方法：

```rust
use std::fmt::Display;

struct Pair<T> {
    x: T,
    y: T,
}

impl<T> Pair<T> {
    fn new(x: T, y: T) -> Self {
        Self { x, y }
    }
}

impl<T: Display + PartialOrd> Pair<T> {
    fn cmp_display(&self) {
        if self.x >= self.y {
            println!("The largest member is x = {}", self.x);
        } else {
            println!("The largest member is y = {}", self.y);
        }
    }
}
```

## 泛型实现

特征可以为所有满足特定条件的类型实现：

```rust
impl<T: Display> ToString for T {
    // 实现细节
}
```

这称为**泛型实现(blanket implementation)**，标准库中广泛使用这种模式。

## 重要标准库特征

Rust标准库定义了许多重要特征：

### 常见特征

- `Clone` - 创建类型的副本
- `Copy` - 可以按位复制类型
- `Display` - 格式化输出
- `Debug` - 调试格式化
- `PartialEq` - 部分相等比较
- `Eq` - 完全相等比较
- `PartialOrd` - 部分排序
- `Ord` - 完全排序
- `Hash` - 可哈希类型
- `Iterator` - 迭代器
- `Into` - 类型转换

### 派生特征

许多特征可以使用`#[derive]`属性自动实现：

```rust
#[derive(Debug, Clone, PartialEq)]
struct Point {
    x: i32,
    y: i32,
}
```

## 特征对象

特征对象允许运行时多态：

```rust
pub trait Draw {
    fn draw(&self);
}

pub struct Button {
    pub width: u32,
    pub height: u32,
}

impl Draw for Button {
    fn draw(&self) {
        // 绘制按钮的实现
    }
}

pub struct Screen {
    pub components: Vec<Box<dyn Draw>>,
}

impl Screen {
    pub fn run(&self) {
        for component in self.components.iter() {
            component.draw();
        }
    }
}
```

`Box<dyn Draw>`是特征对象，它允许在运行时存储不同类型的值，只要它们实现了`Draw`特征。

## 孤儿规则

Rust有一个称为**孤儿规则**的限制：只有当特征或类型至少有一个在当前crate中本地定义时，才能为该类型实现特征。

这防止了冲突：
- 两个crate不能为同一类型实现相同特征
- 防止破坏现有代码

## 总结

特征是Rust中强大的抽象工具，它们：

1. 定义共享行为
2. 启用多态
3. 与泛型结合提供灵活性
4. 支持默认实现
5. 允许条件实现

特征与泛型一起构成了Rust类型系统的核心，使Rust既安全又表达力强。