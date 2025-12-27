# 注释

所有程序员都力求使其代码易于理解，不过有时还需要提供额外的解释。在这种情况下，程序员在源码中留下注释（comments），编译器会忽略它们，不过阅读代码的人可能觉得有用。

这是一个简单的注释：

```rust
// hello, world
```

在Rust中，惯用的注释样式是以两个斜杠开始注释，并持续到本行的结尾。对于超过一行的注释，需要在每一行前都加上`//`，像这样：

```rust
// So we're doing something complicated here, long enough that we need
// multiple lines of comments to do it! Whew! Hopefully, this comment will
// explain what's going on.
```

注释也可以放在包含代码的行的末尾：

```rust
fn main() {
    let lucky_number = 7; // I'm feeling lucky today
}
```

不过你更经常看到的是以这种格式使用它们，也就是位于它所解释的代码行的上面一行：

```rust
fn main() {
    // I'm feeling lucky today
    let lucky_number = 7;
}
```

## 文档注释

Rust还有另一种注释，称为文档注释，用于生成API文档。文档注释使用`///`而不是`//`：

```rust
/// Adds one to the number given.
///
/// # Examples
///
/// ```
/// let arg = 5;
/// let answer = my_crate::add_one(arg);
///
/// assert_eq!(answer, 6);
/// ```
pub fn add_one(x: i32) -> i32 {
    x + 1
}
```

文档注释可以包含Markdown格式，常用于描述函数的功能、参数、返回值和示例。

## 注释的用途

### 解释复杂逻辑

当代码包含复杂算法或业务逻辑时，注释可以帮助理解：

```rust
fn calculate_fibonacci(n: u32) -> u32 {
    if n <= 1 {
        return n;
    }
    
    // 使用动态规划避免重复计算
    let mut a = 0;
    let mut b = 1;
    
    for _ in 2..=n {
        let temp = a + b;
        a = b;
        b = temp;
    }
    
    b
}
```

### 标记待完成的工作

```rust
fn main() {
    // TODO: 实现更高效的排序算法
    let numbers = [3, 1, 4, 1, 5, 9, 2, 6, 5];
    
    // 目前使用简单的排序
    let mut sorted = numbers.to_vec();
    sorted.sort();
    
    println!("排序结果: {:?}", sorted);
}
```

### 临时禁用代码

```rust
fn main() {
    let x = 5;
    
    // let y = 6; // 暂时禁用这行代码
    
    println!("x = {}", x);
}
```

## 注释的最佳实践

1. **解释"为什么"而不是"是什么"**：代码本身说明了"是什么"，注释应该解释为什么这样做
2. **保持注释简洁**：避免冗长或不必要的注释
3. **保持注释更新**：过时的注释比没有注释更糟糕
4. **使用文档注释**：为公共API编写文档注释

## 总结

- 注释是代码中用于解释代码功能的文本，编译器会忽略它们
- Rust使用`//`创建单行注释，`/* */`创建多行注释
- 文档注释使用`///`，可以包含Markdown格式
- 好的注释解释"为什么"而不是"是什么"
- 注释应该保持简洁、准确和最新

良好的注释习惯是编写可维护代码的重要组成部分，它们帮助你和他人更好地理解代码的意图和实现。