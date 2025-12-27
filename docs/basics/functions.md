# 函数

函数在Rust代码中非常普遍。你已经见过语言中最重要的函数之一：main函数，它是很多程序的入口点。你也见过fn关键字，它用来声明新函数。

Rust代码中的函数和变量名使用snake case规范风格（所有字母都是小写并使用下划线分隔单词）。

## 函数定义

我们通过输入fn后面跟着函数名和一对圆括号来定义函数。大括号告诉编译器哪里是函数体的开始和结尾：

```rust
fn main() {
    println!("Hello, world!");

    another_function();
}

fn another_function() {
    println!("Another function.");
}
```

可以使用函数名后跟圆括号来调用我们定义过的任意函数。

## 参数

我们可以定义为拥有参数（parameters）的函数，参数是特殊变量，是函数签名的一部分：

```rust
fn main() {
    another_function(5);
}

fn another_function(x: i32) {
    println!("The value of x is: {x}");
}
```

在函数签名中，必须声明每个参数的类型。这是Rust设计中一个经过慎重考虑的决定：要求在函数定义中提供类型注解，意味着编译器再也不需要你在代码的其他地方注明类型来指出你的意图。

当定义多个参数时，使用逗号分隔：

```rust
fn main() {
    print_labeled_measurement(5, 'h');
}

fn print_labeled_measurement(value: i32, unit_label: char) {
    println!("The measurement is: {value}{unit_label}");
}
```

## 语句和表达式

函数体由一系列的语句和一个可选的结尾表达式构成。因为Rust是一门基于表达式（expression-based）的语言，理解语句与表达式的区别很重要：

- 语句（Statements）是执行一些操作但不返回值的指令
- 表达式（Expressions）计算并产生一个值

使用let关键字创建变量并绑定一个值是一个语句：

```rust
fn main() {
    let y = 6;
}
```

语句不返回值，因此不能把let语句赋值给另一个变量：

```rust
let x = (let y = 6); // 错误：期望表达式，找到let语句
```

表达式会计算出一个值，大部分Rust代码是由表达式组成的。例如，5 + 6是一个表达式并计算出值11。函数调用是一个表达式，宏调用是一个表达式，用大括号创建的一个新的块作用域也是一个表达式：

```rust
fn main() {
    let y = {
        let x = 3;
        x + 1
    };

    println!("The value of y is: {y}");
}
```

这个表达式：
```
{
    let x = 3;
    x + 1
}
```
是一个代码块，它的值是4。注意x + 1这一行在结尾没有分号，表达式的结尾没有分号。如果在表达式的结尾加上分号，它就变成了语句，而语句不会返回值。

## 具有返回值的函数

函数可以向调用它的代码返回值。我们并不对返回值命名，但要在箭头（->）后声明它的类型。在Rust中，函数的返回值等同于函数体最后一个表达式的值：

```rust
fn five() -> i32 {
    5
}

fn main() {
    let x = five();

    println!("The value of x is: {x}");
}
```

five函数的返回值是5，所以返回值类型是i32。函数体只有单单一个5也没有分号，因为这是一个表达式，我们想要返回它的值。

让我们看看另一个例子：

```rust
fn main() {
    let x = plus_one(5);

    println!("The value of x is: {x}");
}

fn plus_one(x: i32) -> i32 {
    x + 1
}
```

如果在包含x + 1的行尾加上一个分号，把它从表达式变成语句，我们将看到一个错误：

```rust
fn plus_one(x: i32) -> i32 {
    x + 1; // 错误：类型不匹配
}
```

主要的错误信息是"mismatched types"（类型不匹配），因为语句并不会返回值，使用单位类型()表示不返回值。因为不返回值与函数定义相矛盾，从而出现一个错误。

## 总结

- 使用fn关键字定义函数
- 函数可以有参数，参数必须有类型注解
- 语句执行操作但不返回值，表达式计算并返回值
- 函数可以返回值，使用->指定返回类型
- 函数的返回值等同于函数体最后一个表达式的值
- 表达式的结尾不能有分号，否则会变成语句

函数是Rust代码组织的基本单位，掌握函数定义和使用是学习Rust的重要基础。