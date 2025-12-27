# 可恢复错误与Result

与不可恢复错误不同，可恢复错误是那些程序可以从错误中恢复并继续执行的错误。这些错误通常不是致命的，程序可以采取一些措施来处理它们。

## Result枚举

Rust的标准库提供了`Result<T, E>`枚举来优雅地处理可能失败的操作。这个枚举有两个变体：

- `Ok(T)`：表示操作成功，包含一个值
- `Err(E)`：表示操作失败，包含一个错误

### 基本用法

让我们看一个使用`Result`的简单示例：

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

- `File::open`可能成功，返回`Ok(file)`，其中`file`是一个文件句柄
- 如果失败，返回`Err(error)`，其中包含错误信息

### 错误传播

`?`操作符是Rust中错误传播的简写方式。当我们使用`?`时，如果操作返回`Err`，则该错误会自动传播给调用者：

```rust
use std::fs::File;

fn read_username_from_file() -> Result<String, std::io::Error> {
    let greeting_file_result = File::open("hello.txt")?;
    let mut username = String::new();
    file.read_to_string(&mut username)?;
    Ok(username)
}

fn main() {
    match read_username_from_file() {
        Ok(username) => println!("用户名：{}", username),
        Err(e) => eprintln!("读取文件时出错：{}", e),
    }
}
```

在这个例子中，`read_username_from_file`函数中的`?`操作符会检查`File::open`的结果。如果结果是`Ok`，则继续执行；如果是`Err`，则错误会传播给`main`函数，然后由`main`函数处理。

### 使用unwrap_or_else

有时候我们想在错误发生时提供一个默认值，而不是传播错误：

```rust
use std::fs::File;

fn main() {
    let username = read_username_from_file()
        .unwrap_or_else(|| {
            String::from("默认用户")
        });
    
    println!("用户名：{}", username);
}
```

在这个例子中：

- 如果`read_username_from_file`成功，返回`Ok(username)`
- 如果失败，`unwrap_or_else`会执行闭包，返回"默认用户"

### 错误处理的最佳实践

1. **明确错误类型**：使用`Result<T, E>`明确表示操作可能失败
2. **提供有意义的错误信息**：帮助用户理解问题所在
3. **错误传播**：使用`?`操作符让错误自然传播
4. **避免panic**：在生产代码中使用`Result`和适当的错误处理，而不是`panic!`

## 总结

Rust的错误处理机制通过`Result<T, E>`枚举和`?`操作符提供了一种强大而类型安全的方式来处理可能失败的操作。与许多语言中的异常不同，Rust强制你在编译时就考虑所有可能的错误情况，使你的程序更加健壮和可靠。