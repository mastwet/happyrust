# 切片

切片是对数组、字符串等集合的部分引用，它允许你引用数据的连续部分而不获取所有权。

## 什么是切片

切片是不拥有数据的引用，它由起始索引和长度组成：

```rust
fn main() {
    let s = String::from("hello world");
    let hello = &s[0..5];  // 对 "hello" 的切片
    let world = &s[6..11]; // 对 "world" 的切片
    
    println!("第一个词: {}, 第二个词: {}", hello, world);
}
```

## 切片语法

使用 `[start..end]` 语法创建切片，其中 `start` 是起始索引（包含），`end` 是结束索引（不包含）：

```rust
let s = String::from("hello");

// 不同的切片方式
let slice1 = &s[0..2];  // "he"
let slice2 = &s[..2];   // 等同于上面的写法
let slice3 = &s[3..];   // "lo"
let slice4 = &s[..];    // 整个字符串
```

## 字符串切片

字符串切片的类型是 `&str`：

```rust
fn first_word(s: &String) -> &str {
    let bytes = s.as_bytes();
    
    for (i, &item) in bytes.iter().enumerate() {
        if item == b' ' {
            return &s[0..i];
        }
    }
    
    &s[..]
}

fn main() {
    let s = String::from("hello world");
    let first = first_word(&s);
    
    println!("第一个词: {}", first);
}
```

## 字符串字面值是切片

字符串字面值的类型就是 `&str`：

```rust
let s = "hello, world";  // s 的类型是 &str
```

## 数组切片

也可以对数组创建切片：

```rust
fn main() {
    let a = [1, 2, 3, 4, 5];
    let slice = &a[1..3];  // 包含 [2, 3]
    
    println!("切片: {:?}", slice);
}
```

## 切片与所有权

切片不获取数据的所有权，所以原数据仍然可用：

```rust
fn main() {
    let mut s = String::from("hello world");
    
    let word = first_word(&s);
    // s.clear();  // 错误！不能在借用 s 时修改它
    
    println!("第一个词: {}", word);
}
```

## 切片作为参数

使用 `&str` 作为参数类型，使函数更通用：

```rust
fn first_word(s: &str) -> &str {  // 接受 &str 而不是 &String
    let bytes = s.as_bytes();
    
    for (i, &item) in bytes.iter().enumerate() {
        if item == b' ' {
            return &s[0..i];
        }
    }
    
    &s[..]
}

fn main() {
    let my_string = String::from("hello world");
    let my_string_literal = "hello world";
    
    let word1 = first_word(&my_string[..]);  // String 的切片
    let word2 = first_word(&my_string);      // String 的引用
    let word3 = first_word(my_string_literal); // 字符串字面值
    
    println!("{} {} {}", word1, word2, word3);
}
```

## 总结

- 切片是对集合的部分引用
- 切片不获取数据的所有权
- 字符串切片的类型是 `&str`
- 切片语法是 `[start..end]`
- 切片让函数更通用，可以接受多种类型的输入

切片是 Rust 中处理数据集合的高效方式，它避免了不必要的所有权转移。