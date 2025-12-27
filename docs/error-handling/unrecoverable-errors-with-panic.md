# 不可恢复错误与Panic!

在Rust中，错误处理是一个核心概念，它与其他语言中的异常处理有所不同。Rust将错误分为两大类：**不可恢复错误**和**可恢复错误**。

## 不可恢复错误

不可恢复错误是那些会导致程序无法继续执行的严重问题，例如：

- 尝试访问数组越界
- 尝试读取不存在的文件
- 尝试除以零
- 空指针解引用

当这些错误发生时，Rust默认会调用`panic!`宏，这会：

1. 打印错误信息到标准错误输出
2. 展开调用栈
3. 清理栈数据
4. 退出程序

### 示例：数组越界错误

让我们看一个会导致panic的示例：

```rust
fn main() {
    let v = vec![1, 2, 3];
    v[99]; // 这里会导致panic!
}
```

当你运行这个程序时，会看到类似以下的输出：

```text
thread 'main' panicked at src/main.rs:4:5:
index out of bounds: the len is 3 but the index is 99
```

### 使用panic!宏

`panic!`宏是Rust中处理不可恢复错误的标准方式。它接受一个字符串参数，并将其作为错误信息显示：

```rust
fn main() {
    let v = vec![1, 2, 3];
    
    // 检查索引是否有效
    if v.len() > 3 {
        // 这里会导致panic!
    }
    
    // 使用panic!宏提供更好的错误信息
    panic!("索引{}超出数组范围，当前长度：{}", v.len());
}
```

输出会更有用：

```text
thread 'main' panicked at src/main.rs:7:13:
索引100超出数组范围，当前长度：3
```

### 自定义错误信息

你可以为`panic!`宏提供自定义错误消息：

```rust
fn main() {
    let v = vec![1, 2, 3];
    
    if v.len() > 3 {
        panic!("自定义错误：数组索引{}超出范围！", v.len());
    }
}
```

## 可恢复错误

与不可恢复错误不同，可恢复错误是那些程序可以从错误中恢复并继续执行的错误。例如：

- 文件不存在但可以创建
- 网络连接失败但可以重试
- 用户输入无效但可以提示重新输入

### Result类型与可恢复错误

Rust提供了`Result<T, E>`枚举来优雅地处理可能失败的操作：

```rust
use std::fs::File;

fn read_username_from_file() -> Result<String, std::io::Error> {
    let greeting_file_result = File::open("hello.txt");
    
    match greeting_file_result {
        Ok(file) => {
            let mut username = String::new();
            file.read_to_string(&mut username)?;
            Ok(username)
        }
        Err(error) => Err(format!("无法打开文件：{}", error)),
    }
}
```

在这个例子中：

- `Ok(T)`变体表示成功，包含文件内容
- `Err(E)`变体表示失败，包含错误信息

### 错误传播

在Rust中，你可以使用`?`操作符来传播错误，而不需要显式处理每个错误：

```rust
use std::fs;
use std::io::{self, Read};

fn read_username_from_file() -> Result<String, std::io::Error> {
    let mut greeting_file = File::open("hello.txt")?;
    let mut username = String::new();
    greeting_file.read_to_string(&mut username)?;
    Ok(username)
}

fn main() {
    match read_username_from_file() {
        Ok(username) => println!("用户名：{}", username),
        Err(e) => eprintln!("读取文件时出错：{}", e),
    }
}
```

`?`操作符会自动：
1. 如果操作返回`Ok`，则继续执行并返回`Ok`中的值
2. 如果操作返回`Err`，则立即返回`Err`，将错误传播给调用者

### 错误处理的最佳实践

1. **明确错误类型**：使用`Result<T, E>`明确表示可能失败的操作
2. **提供有意义的错误信息**：帮助用户理解问题所在
3. **考虑错误恢复**：对于可恢复错误，提供合理的恢复策略
4. **避免panic**：在库代码中使用`Result`而不是`panic!`，让调用者决定如何处理错误

## 总结

Rust的错误处理机制通过`Result<T, E>`枚举和`?`操作符提供了一种强大而安全的方式来处理可能失败的操作。虽然`panic!`在开发和调试时很有用，但在生产代码中，你应该优先使用`Result`类型和适当的错误处理，而不是让程序崩溃。

这种设计哲学使Rust程序更加健壮，因为它强制你考虑所有可能的失败情况，并在编译时就确保你的代码能够优雅地处理错误。