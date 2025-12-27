# 字符串（String）

Rust 中的字符串处理比其他语言更复杂，但这也使得字符串处理更加安全和高效。本节将详细介绍 Rust 中的字符串类型和相关操作。

## 字符串类型概述

Rust 提供了几种字符串类型：

1. **`String`**：可增长的、堆分配的 UTF-8 字符串
2. **`&str`**：字符串切片，通常称为字符串字面量
3. **`CString`**：与 C 语言兼容的字符串
4. **`CStr`**：C 字符串的借用版本
5. **`OsString`**：与操作系统兼容的字符串
6. **`OsStr`**：操作系统字符串的借用版本

### String vs &str

| 特性 | String | &str |
|------|--------|------|
| 所有权 | 拥有 | 借用 |
| 存储位置 | 堆 | 可以是堆、栈或静态内存 |
| 可变性 | 可变 | 不可变 |
| 大小 | 可变 | 固定 |

## 创建字符串

### 创建空字符串

```rust
fn main() {
    let mut s = String::new();
    s.push_str("Hello");
    println!("{}", s);  // Hello
}
```

### 使用 `to_string()` 方法

```rust
fn main() {
    let s = "Hello".to_string();
    println!("{}", s);  // Hello
    
    // 从字面量创建
    let s = String::from("Hello");
    println!("{}", s);  // Hello
}
```

### 使用 `String::from()` 方法

```rust
fn main() {
    let s = String::from("Hello, world!");
    println!("{}", s);
}
```

## 字符串操作

### 追加字符串

```rust
fn main() {
    let mut s = String::from("Hello");
    
    // 追加字符串切片
    s.push_str(", world!");
    println!("{}", s);  // Hello, world!
    
    // 追加字符
    s.push('?');
    println!("{}", s);  // Hello, world!?
}
```

### 连接字符串

```rust
fn main() {
    let s1 = String::from("Hello, ");
    let s2 = String::from("world!");
    
    // 使用 + 运算符
    let s3 = s1 + &s2;  // s1 已被移动，不能再使用
    println!("{}", s3);  // Hello, world!
    
    // 使用 format! 宏
    let s1 = String::from("Hello");
    let s2 = String::from("world");
    let s3 = format!("{} {}!", s1, s2);  // s1 和 s2 仍然可用
    println!("{}", s3);  // Hello world!
}
```

### 字符串长度

```rust
fn main() {
    let s = "你好";
    println!("字节长度: {}", s.len());        // 6 (UTF-8 编码)
    println!("字符长度: {}", s.chars().count());  // 2
}
```

## 遍历字符串

### 按字节遍历

```rust
fn main() {
    let s = "Hello";
    for byte in s.bytes() {
        println!("{}", byte);
    }
}
```

### 按字符遍历

```rust
fn main() {
    let s = "你好，世界";
    for c in s.chars() {
        println!("{}", c);
    }
}
```

### 按字符簇遍历

```rust
fn main() {
    let s = "áéíóú";  // 包含组合字符
    for grapheme in s.graphemes(true) {
        println!("{}", grapheme);
    }
}
```

## 字符串切片

### 基本切片

```rust
fn main() {
    let s = String::from("Hello, world!");
    let hello = &s[0..5];  // "Hello"
    let world = &s[7..12]; // "world"
    println!("{}, {}", hello, world);
}
```

### 注意字节边界

```rust
fn main() {
    let s = "你好";
    // let hello = &s[0..2];  // 错误：不在字符边界上
    let hello = &s[0..3];  // 正确："你"
    println!("{}", hello);
}
```

## 字符串搜索和替换

### 查找字符或子串

```rust
fn main() {
    let s = "Hello, world!";
    
    // 查找字符
    match s.find(',') {
        Some(index) => println!("找到逗号，索引: {}", index),
        None => println!("没有找到逗号"),
    }
    
    // 查找子串
    match s.find("world") {
        Some(index) => println!("找到 'world'，索引: {}", index),
        None => println!("没有找到 'world'"),
    }
}
```

### 检查是否包含

```rust
fn main() {
    let s = "Hello, world!";
    println!("包含 'Hello': {}", s.contains("Hello"));  // true
    println!("包含 'Rust': {}", s.contains("Rust"));     // false
}
```

### 替换

```rust
fn main() {
    let s = "Hello, world!";
    
    // replace 返回新的 String
    let new_s = s.replace("world", "Rust");
    println!("{}", new_s);  // Hello, Rust!
    
    // replacen 限制替换次数
    let s = "apple, banana, apple, orange";
    let new_s = s.replacen("apple", "fruit", 1);
    println!("{}", new_s);  // fruit, banana, apple, orange
}
```

## 字符串分割

### 按字符分割

```rust
fn main() {
    let s = "apple,banana,orange";
    let fruits: Vec<&str> = s.split(',').collect();
    println!("{:?}", fruits);  // ["apple", "banana", "orange"]
}
```

### 按空白字符分割

```rust
fn main() {
    let s = "Hello   world   Rust";
    let words: Vec<&str> = s.split_whitespace().collect();
    println!("{:?}", words);  // ["Hello", "world", "Rust"]
}
```

### 按行分割

```rust
fn main() {
    let s = "第一行\n第二行\n第三行";
    let lines: Vec<&str> = s.lines().collect();
    println!("{:?}", lines);  // ["第一行", "第二行", "第三行"]
}
```

## 字符串修剪

### 移除空白字符

```rust
fn main() {
    let s = "   Hello, world!   ";
    let trimmed = s.trim();
    println!("'{}'", trimmed);  // 'Hello, world!'
    
    // 只修剪开头
    let trimmed_start = s.trim_start();
    println!("'{}'", trimmed_start);  // 'Hello, world!   '
    
    // 只修剪结尾
    let trimmed_end = s.trim_end();
    println!("'{}'", trimmed_end);  // '   Hello, world!'
}
```

### 移除指定字符

```rust
fn main() {
    let s = "!!!Hello!!!";
    let trimmed = s.trim_matches('!');
    println!("{}", trimmed);  // Hello
    
    let s = "123Hello456";
    let trimmed = s.trim_matches(char::is_numeric);
    println!("{}", trimmed);  // Hello
}
```

## 大小写转换

```rust
fn main() {
    let s = "Hello, World!";
    
    // 转为大写
    let upper = s.to_uppercase();
    println!("{}", upper);  // HELLO, WORLD!
    
    // 转为小写
    let lower = s.to_lowercase();
    println!("{}", lower);  // hello, world!
}
```

## 字符串比较

```rust
fn main() {
    let s1 = "Hello";
    let s2 = "hello";
    
    // 区分大小写比较
    println!("s1 == s2: {}", s1 == s2);  // false
    
    // 不区分大小写比较
    println!("s1.to_lowercase() == s2: {}", 
             s1.to_lowercase() == s2);  // true
}
```

## 字符串和数字转换

### 数字转字符串

```rust
fn main() {
    let num = 42;
    let s = num.to_string();
    println!("{}", s);  // 42
    
    let pi = 3.14159;
    let s = format!("{}", pi);
    println!("{}", s);  // 3.14159
}
```

### 字符串转数字

```rust
fn main() {
    let s = "42";
    let num: i32 = s.parse().expect("不是有效的数字");
    println!("{}", num);  // 42
    
    let s = "3.14159";
    let pi: f64 = s.parse().expect("不是有效的浮点数");
    println!("{}", pi);  // 3.14159
    
    // 安全解析
    let s = "abc";
    let result: Result<i32, _> = s.parse();
    match result {
        Ok(num) => println!("数字: {}", num),
        Err(_) => println!("解析失败"),
    }
}
```

## 字符串和向量

### 字符串转字节向量

```rust
fn main() {
    let s = "Hello";
    let bytes = s.as_bytes();
    println!("{:?}", bytes);  // [72, 101, 108, 108, 111]
    
    // 转为 Vec<u8>
    let vec = s.as_bytes().to_vec();
    println!("{:?}", vec);
}
```

### 字节向量转字符串

```rust
fn main() {
    let bytes = vec![72, 101, 108, 108, 111];
    
    // 安全转换
    match String::from_utf8(bytes) {
        Ok(s) => println!("{}", s),  // Hello
        Err(e) => println!("转换失败: {}", e),
    }
    
    // 不安全转换（忽略无效 UTF-8）
    let bytes = vec![72, 101, 108, 108, 111, 255];
    let s = String::from_utf8_lossy(&bytes);
    println!("{}", s);  // Hello�
}
```

## 常用字符串方法

### 检查是否为空

```rust
fn main() {
    let s = "";
    println!("是否为空: {}", s.is_empty());  // true
    
    let s = "Hello";
    println!("是否为空: {}", s.is_empty());  // false
}
```

### 检查是否以指定内容开始或结束

```rust
fn main() {
    let s = "Hello, world!";
    println!("以 'Hello' 开始: {}", s.starts_with("Hello"));  // true
    println!("以 'world!' 结束: {}", s.ends_with("world!"));    // true
}
```

### 重复字符串

```rust
fn main() {
    let s = "Hello ";
    let repeated = s.repeat(3);
    println!("{}", repeated);  // Hello Hello Hello 
}
```

## 处理 Unicode

### 处理不同语言的文本

```rust
fn main() {
    let texts = vec![
        "Hello",
        "你好",
        "こんにちは",
        "안녕하세요",
        "مرحبا",
    ];
    
    for text in texts {
        println!("文本: {}, 字符数: {}, 字节数: {}", 
                 text, 
                 text.chars().count(), 
                 text.len());
    }
}
```

### 处理表情符号

```rust
fn main() {
    let s = "👍🏽🚀🎉";
    println!("字节数: {}", s.len());
    println!("字符数: {}", s.chars().count());
    
    for c in s.chars() {
        println!("字符: {}", c);
    }
}
```

## 性能考虑

### 字符串连接的性能

```rust
fn main() {
    // 不好的做法：多次重新分配
    let mut s = String::new();
    for i in 0..1000 {
        s.push_str(&i.to_string());
        s.push_str(",");
    }
    
    // 好的做法：使用 Vec 预分配
    let parts: Vec<String> = (0..1000).map(|i| i.to_string()).collect();
    let s = parts.join(",");
}
```

### 使用 `String::with_capacity`

```rust
fn main() {
    // 知道大概需要多少容量时预分配
    let mut s = String::with_capacity(1000);
    s.push_str("Hello");
    println!("容量: {}", s.capacity());  // 1000
}
```

## 常见错误和解决方案

### 索引越界

```rust
fn main() {
    let s = "Hello";
    
    // 危险：可能不在字符边界上
    // let c = s[5];
    
    // 安全：使用 chars().nth()
    let c = s.chars().nth(5);
    println!("{:?}", c);  // None
}
```

### 字符串所有权问题

```rust
fn main() {
    let s1 = String::from("Hello");
    let s2 = s1;  // s1 的所有权被移动
    
    // println!("{}", s1);  // 错误：s1 不再有效
    println!("{}", s2);     // 正确
}
```

## 最佳实践

1. **使用 `&str` 作为函数参数**：除非确实需要拥有所有权
2. **预分配容量**：当知道大概需要多少空间时
3. **使用 `format!` 而不是 `+`**：更灵活且不会移动所有权
4. **小心字符串切片**：确保在字符边界上
5. **考虑 Unicode**：处理多语言文本时使用 `chars()` 而不是字节

字符串是 Rust 中一个复杂但强大的特性，理解它们的工作原理对于编写安全高效的 Rust 代码至关重要。