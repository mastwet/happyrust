# 变量和可变性

在Rust中，变量默认是不可变的（immutable），这是Rust提供安全性和简单并发性的重要特性。不过，你仍然可以使用可变变量。

## 不可变变量

当变量不可变时，一旦值被绑定到一个名称上，你就不能改变这个值：

```rust
fn main() {
    let x = 5;
    println!("The value of x is: {x}");
    x = 6;  // 错误：不能对不可变变量x二次赋值
    println!("The value of x is: {x}");
}
```

尝试运行这段代码会产生编译错误：

```
error[E0384]: cannot assign twice to immutable variable `x`
 --> src/main.rs:4:5
  |
2 |     let x = 5;
  |         - first assignment to `x`
3 |     println!("The value of x is: {x}");
4 |     x = 6;
  |     ^^^^^ cannot assign twice to immutable variable
```

这种错误很有价值，因为它可以防止bug。如果一部分代码假设一个值永远不变，而另一部分代码改变了这个值，第一部分代码可能会以不可预料的方式运行。

## 可变变量

你可以在变量名前添加`mut`来使其可变：

```rust
fn main() {
    let mut x = 5;
    println!("The value of x is: {x}");
    x = 6;
    println!("The value of x is: {x}");
}
```

现在程序可以正常运行，输出：
```
The value of x is: 5
The value of x is: 6
```

使用`mut`也向读者表明了其他代码将会改变这个变量值的意图。

## 常量

常量（constants）是绑定到一个名称的不允许改变的值，与变量有几点区别：

- 不允许对常量使用`mut`，常量总是不可变的
- 声明常量使用`const`关键字而不是`let`
- 必须注明值的类型
- 常量只能被设置为常量表达式，不能是运行时计算的值

```rust
const THREE_HOURS_IN_SECONDS: u32 = 60 * 60 * 3;
```

常量的命名约定是在单词之间使用全大写加下划线。常量可以在任何作用域中声明，包括全局作用域。

## 变量遮蔽

我们可以定义一个与之前变量同名的新变量，这称为"遮蔽"（Shadowing）：

```rust
fn main() {
    let x = 5;

    let x = x + 1;

    {
        let x = x * 2;
        println!("The value of x in the inner scope is: {x}");
    }

    println!("The value of x is: {x}");
}
```

输出：
```
The value of x in the inner scope is: 12
The value of x is: 6
```

遮蔽与将变量标记为`mut`是有区别的：
- 当不小心尝试对变量重新赋值时，如果没有使用`let`关键字，就会导致编译时错误
- 当再次使用`let`时，实际上创建了一个新变量，可以改变值的类型

例如，遮蔽允许改变变量的类型：
```rust
let spaces = "   ";
let spaces = spaces.len();  // 从字符串类型变为数字类型
```

但如果使用`mut`尝试改变类型，会导致编译错误。

## 总结

- 变量默认是不可变的
- 使用`mut`关键字使变量可变
- 使用`const`声明常量，必须指定类型
- 变量遮蔽允许创建同名的新变量，甚至可以改变类型
- Rust的类型系统在编译时捕获许多潜在错误