# 引用与借用

引用和借用是 Rust 所有权系统的核心机制，它们让你在不获取所有权的情况下访问数据。

## 什么是引用

引用像指针，指向值但不拥有它。引用使用 `&` 符号表示：

```rust
fn main() {
    let x = 5;
    let r = &x;  // 对 x 的引用
    
    println!("x 的值: {}", r);  // 通过引用访问值
}
```

## 不可变引用

默认情况下，引用是不可变的：

```rust
fn calculate_length(s: &String) -> usize {
    s.len()
}  // s 离开作用域，但没有所有权，所以不会丢弃数据

fn main() {
    let s1 = String::from("hello");
    let len = calculate_length(&s1);  // 借用 s1
    
    println!("字符串 '{}' 的长度是 {}", s1, len);  // s1 仍然有效
}
```

## 可变引用

使用 `&mut` 创建可变引用：

```rust
fn change(some_string: &mut String) {
    some_string.push_str(", world");
}

fn main() {
    let mut s = String::from("hello");
    change(&mut s);  // 可变借用
    
    println!("{}", s);  // 输出: hello, world
}
```

## 借用规则

引用必须遵循以下规则：

1. **同一时间只能有一个可变引用**
2. **同一时间可以有多个不可变引用**
3. **引用必须总是有效**

### 可变引用的限制

```rust
let mut s = String::from("hello");

let r1 = &mut s;  // 第一个可变引用
// let r2 = &mut s;  // 错误！不能有多个可变引用

println!("{}", r1);
```

### 不可变和可变引用不能同时存在

```rust
let mut s = String::from("hello");

let r1 = &s;     // 不可变引用
let r2 = &s;     // 另一个不可变引用
// let r3 = &mut s;  // 错误！不能同时有可变和不可变引用

println!("{}, {}", r1, r2);
```

## 悬垂引用

Rust 编译器确保引用永远不会变成悬垂引用（指向无效内存的引用）：

```rust
// 错误示例
fn dangle() -> &String {  // 错误：返回局部变量的引用
    let s = String::from("hello");
    &s
}  // s 在这里被丢弃

// 正确做法
fn no_dangle() -> String {
    let s = String::from("hello");
    s  // 返回值的所有权被转移
}
```

## 引用的规则总结

- 在任意给定时间，要么只能有一个可变引用，要么只能有多个不可变引用
- 引用必须总是有效
- 不能返回指向局部变量的引用

引用和借用让你在不获取所有权的情况下使用数据，这是 Rust 内存安全的关键机制之一。