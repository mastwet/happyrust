# 什么是所有权

所有权是 Rust 用于管理内存的一组规则。它让 Rust 能够在没有垃圾回收器的情况下保证内存安全。

## 所有权三大规则

1. **每个值都有一个所有者**
2. **同一时间只能有一个所有者**
3. **当所有者离开作用域时，值将被丢弃**

## 栈与堆

理解所有权需要先了解栈和堆的区别：

- **栈**：存储已知固定大小的数据，访问速度快
- **堆**：存储大小未知或可能变化的数据，访问速度较慢

## 所有权转移

当将一个值赋给另一个变量时，所有权会发生转移：

```rust
fn main() {
    let s1 = String::from("hello");
    let s2 = s1;  // 所有权从 s1 转移到 s2
    
    // s1 不再有效
    // println!("{}", s1);  // 错误！
}
```

## 克隆

如果需要保留原有变量的所有权，可以使用 `clone` 方法：

```rust
fn main() {
    let s1 = String::from("hello");
    let s2 = s1.clone();  // 创建深度拷贝
    
    println!("s1 = {}, s2 = {}", s1, s2);  // 两者都有效
}
```

## 拷贝 trait

对于存储在栈上的简单类型（如整数），赋值会自动拷贝：

```rust
fn main() {
    let x = 5;
    let y = x;  // 自动拷贝
    
    println!("x = {}, y = {}", x, y);  // 两者都有效
}
```

## 函数与所有权

传递给函数的值会发生所有权转移：

```rust
fn takes_ownership(some_string: String) {
    println!("{}", some_string);
}  // some_string 在这里被丢弃

fn makes_copy(some_integer: i32) {
    println!("{}", some_integer);
}  // some_integer 在这里被丢弃，但因为是拷贝所以不影响原值

fn main() {
    let s = String::from("hello");
    takes_ownership(s);  // s 的所有权被转移
    
    let x = 5;
    makes_copy(x);  // x 被拷贝，仍然可用
    println!("{}", x);
}
```

## 返回值与所有权

函数可以返回值的所有权：

```rust
fn gives_ownership() -> String {
    let some_string = String::from("yours");
    some_string  // 返回值的所有权被转移给调用者
}

fn takes_and_gives_back(a_string: String) -> String {
    a_string  // 返回传入值的所有权
}

fn main() {
    let s1 = gives_ownership();
    let s2 = String::from("hello");
    let s3 = takes_and_gives_back(s2);  // s2 的所有权被转移给 s3
}  // s1 和 s3 在这里被丢弃
```

## 总结

所有权系统是 Rust 内存管理的核心，它通过编译时检查确保内存安全，避免了垃圾回收的性能开销。虽然需要一些时间适应，但一旦掌握，就能编写出既安全又高效的代码。