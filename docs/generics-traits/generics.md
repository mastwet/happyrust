# 泛型

每一个编程语言都有高效处理重复概念的工具。在 Rust 中其工具之一就是 泛型（generics）：具体类型或其他属性的抽象替代。我们可以表达泛型的属性，比如它们的行为或如何与其他泛型相关联，而不需要在编写和编译代码时知道它们在这里实际上代表什么。

函数可以获取一些不同于 i32 或 String 这样具体类型的泛型参数，就像一个获取未知类型值的函数可以对多种具体类型的值运行同一段代码一样。事实上我们已经使用过第六章的 Option<T>，第八章的 Vec<T> 和 HashMap<K, V>，以及第九章的 Result<T, E> 这些泛型了。本章会探索如何使用泛型定义我们自己的类型、函数和方法！

首先，我们将回顾一下提取函数以减少代码重复的机制。接下来，我们将使用相同的技术，从两个仅参数类型不同的函数中创建一个泛型函数。我们也会讲到结构体和枚举定义中的泛型。

## 提取函数来减少重复

泛型允许我们使用一个可以代表多种类型的占位符来替换特定类型，以此来减少代码冗余。在深入了解泛型的语法之前，我们首先来看一种没有使用泛型的减少冗余的方法，即提取一个函数。在这个函数中，我们用一个可以代表多种值的占位符来替换具体的值。接着我们使用相同的技术来提取一个泛型函数！通过学习如何识别并提取可以整合进一个函数的重复代码，你也会开始识别出可以使用泛型的重复代码。

让我们从下面这个寻找列表中最大值的小程序开始：

```rust
fn main() {
    let number_list = vec![34, 50, 25, 100, 65];

    let mut largest = &number_list[0];

    for number in &number_list {
        if number > largest {
            largest = number;
        }
    }

    println!("The largest number is {largest}");
}
```

这段代码获取一个整型列表，存放在变量 number_list 中。它将列表的第一个数字的引用放入了变量 largest 中。接着遍历了列表中的所有数字，如果当前值大于 largest 中储存的值，将 largest 替换为这个值。如果当前值小于或者等于目前为止的最大值，变量保持不变，并且代码移动到列表中的下一个数字。当列表中所有值都被考虑到之后，largest 将会指向最大值，在这里也就是 100。

我们的任务是在两个不同的数字列表中寻找最大值。为此我们可以选择重复示例中的代码在程序的两个不同位置使用相同的逻辑，如示例所示：

```rust
fn main() {
    let number_list = vec![34, 50, 25, 100, 65];

    let mut largest = &number_list[0];

    for number in &number_list {
        if number > largest {
            largest = number;
        }
    }

    println!("The largest number is {largest}");

    let number_list = vec![102, 34, 6000, 89, 54, 2, 43, 8];

    let mut largest = &number_list[0];

    for number in &number_list {
        if number > largest {
            largest = number;
        }
    }

    println!("The largest number is {largest}");
}
```

虽然代码能够执行，但是重复的代码是冗余且容易出错的，更新逻辑时我们不得不记住需要修改多处地方的代码。

为了消除重复，我们要创建一层抽象，定义一个处理任意整型列表作为参数的函数。这个方案使得代码更简洁，并且表现了寻找任意列表中最大值这一概念。

在示例的程序中将寻找最大值的代码提取到了一个叫做 largest 的函数中。接着我们调用该函数来寻找示例中两个列表中的最大值。之后也可以将该函数用于任何可能的 i32 值的列表。

```rust
fn largest(list: &[i32]) -> &i32 {
    let mut largest = &list[0];

    for item in list {
        if item > largest {
            largest = item;
        }
    }

    largest
}

fn main() {
    let number_list = vec![34, 50, 25, 100, 65];

    let result = largest(&number_list);
    println!("The largest number is {result}");

    let number_list = vec![102, 34, 6000, 89, 54, 2, 43, 8];

    let result = largest(&number_list);
    println!("The largest number is {result}");
}
```

largest 函数有一个参数 list，它代表会传递给函数的任何具体的 i32值的 slice。函数定义中的 list 代表任何 &[i32]。当调用 largest 函数时，其代码实际上运行于我们传递的特定值上。

总的来说，从示例中代码的修改经历了如下几步：

1. 找出重复代码。
2. 将重复代码提取到了一个函数中，并在函数签名中指定了代码中的输入和返回值。
3. 将重复代码的两个实例，改为调用函数。

接下来我们会使用相同的步骤通过泛型来减少重复。与函数体可以处理任意的 list 而不是具体的值一样，泛型也允许代码处理任意类型。

如果我们有两个函数，一个寻找一个 i32 值的 slice 中的最大项而另一个寻找 char 值的 slice 中的最大项该怎么办？该如何消除重复呢？让我们拭目以待！

### 泛型函数语法

泛型函数的语法包括：

1. 在函数名后声明泛型参数，使用尖括号`<>`
2. 在参数和返回类型中使用泛型参数

```rust
fn function_name<T>(param: T) -> T {
    // 函数体
}
```

可以有多个泛型参数：

```rust
fn print_two<T, U>(x: T, y: U) {
    println!("x: {:?}", x);
    println!("y: {:?}", y);
}
```

## 结构体中的泛型

我们也可以在结构体定义中使用泛型：

```rust
struct Point<T> {
    x: T,
    y: T,
}

fn main() {
    let integer = Point { x: 5, y: 10 };
    let float = Point { x: 1.0, y: 4.0 };
}
```

### 多个泛型参数

结构体可以有多个泛型参数：

```rust
struct Point<T, U> {
    x: T,
    y: U,
}

fn main() {
    let both_integer = Point { x: 5, y: 10 };
    let both_float = Point { x: 1.0, y: 4.0 };
    let integer_and_float = Point { x: 5, y: 4.0 };
}
```

## 枚举中的泛型

枚举也可以使用泛型。最著名的例子是`Option<T>`和`Result<T, E>`：

```rust
enum Option<T> {
    Some(T),
    None,
}

enum Result<T, E> {
    Ok(T),
    Err(E),
}
```

这些枚举可以持有任何类型的数据，使它们非常灵活和可重用。

## 方法中的泛型

我们可以为泛型结构体实现方法：

```rust
struct Point<T> {
    x: T,
    y: T,
}

impl<T> Point<T> {
    fn x(&self) -> &T {
        &self.x
    }
}

fn main() {
    let p = Point { x: 5, y: 10 };
    println!("p.x = {}", p.x());
}
```

### 特定类型的实现

我们也可以为特定类型实现方法：

```rust
impl Point<f32> {
    fn distance_from_origin(&self) -> f32 {
        (self.x.powi(2) + self.y.powi(2)).sqrt()
    }
}
```

### 方法中的不同泛型参数

方法的泛型参数可以与结构体的泛型参数不同：

```rust
struct Point<X1, Y1> {
    x: X1,
    y: Y1,
}

impl<X1, Y1> Point<X1, Y1> {
    fn mixup<X2, Y2>(self, other: Point<X2, Y2>) -> Point<X1, Y2> {
        Point {
            x: self.x,
            y: other.y,
        }
    }
}
```

## 泛型的性能

使用泛型不会导致运行时性能损失。Rust通过在编译时进行**单态化(monomorphization)**来实现这一点：

1. 编译器查看所有使用泛型代码的地方
2. 为每个具体类型生成特化的代码
3. 替换泛型为具体类型

例如：

```rust
let integer = Some(5);
let float = Some(5.0);
```

编译器会生成类似于以下代码：

```rust
enum Option_i32 {
    Some(i32),
    None,
}

enum Option_f64 {
    Some(f64),
    None,
}

fn main() {
    let integer = Option_i32::Some(5);
    let float = Option_f64::Some(5.0);
}
```

这意味着使用泛型的代码与为每种类型编写特定代码的运行效率相同，但代码更加简洁和可维护。

## 常见泛型集合

Rust标准库中的许多集合类型都是泛型的：

- `Vec<T>` - 动态数组
- `HashMap<K, V>` - 键值对映射
- `Option<T>` - 可选值
- `Result<T, E>` - 错误处理

这些泛型类型使标准库既灵活又高效。

## 总结

泛型是Rust中强大的工具，它们：

1. 允许编写可重用的代码
2. 在编译时保持类型安全
3. 不引入运行时开销
4. 是Rust类型系统的核心组成部分

掌握泛型是成为一名高效Rust程序员的关键步骤，它们与特征一起工作，提供了强大的抽象能力。
## 泛型函数

让我们编写一个泛型版本的 largest 函数，它可以处理任何实现了 PartialOrd trait 的类型：

```rust
fn largest<T: PartialOrd>(list: &[T]) -> &T {
    let mut largest = &list[0];

    for item in list {
        if item > largest {
            largest = item;
        }
    }

    largest
}

fn main() {
    let number_list = vec![34, 50, 25, 100, 65];
    let result = largest(&number_list);
    println!("The largest number is {result}");

    let char_list = vec!['y', 'm', 'a', 'q'];
    let result = largest(&char_list);
    println!("The largest char is {result}");
}
```

在这个定义中：
- `T`是泛型类型参数，代表任何类型
- `PartialOrd`是一个trait bound，确保`T`类型的值可以进行比较
- 函数可以接受任何实现了`PartialOrd` trait的类型的切片

### 泛型函数语法

泛型函数的语法包括：

1. 在函数名后声明泛型参数，使用尖括号`<>`
2. 在参数和返回类型中使用泛型参数

```rust
fn function_name<T>(param: T) -> T {
    // 函数体
}
```

可以有多个泛型参数：

```rust
fn print_two<T, U>(x: T, y: U) {
    println!("x: {:?}", x);
    println!("y: {:?}", y);
}
```

## 结构体中的泛型

我们也可以在结构体定义中使用泛型：

```rust
struct Point<T> {
    x: T,
    y: T,
}

fn main() {
    let integer = Point { x: 5, y: 10 };
    let float = Point { x: 1.0, y: 4.0 };
}
```

### 多个泛型参数

结构体可以有多个泛型参数：

```rust
struct Point<T, U> {
    x: T,
    y: U,
}

fn main() {
    let both_integer = Point { x: 5, y: 10 };
    let both_float = Point { x: 1.0, y: 4.0 };
    let integer_and_float = Point { x: 5, y: 4.0 };
}
```

## 枚举中的泛型

枚举也可以使用泛型。最著名的例子是`Option<T>`和`Result<T, E>`：

```rust
enum Option<T> {
    Some(T),
    None,
}

enum Result<T, E> {
    Ok(T),
    Err(E),
}
```

这些枚举可以持有任何类型的数据，使它们非常灵活和可重用。

## 方法中的泛型

我们可以为泛型结构体实现方法：

```rust
struct Point<T> {
    x: T,
    y: T,
}

impl<T> Point<T> {
    fn x(&self) -> &T {
        &self.x
    }
}

fn main() {
    let p = Point { x: 5, y: 10 };
    println!("p.x = {}", p.x());
}
```

### 特定类型的实现

我们也可以为特定类型实现方法：

```rust
impl Point<f32> {
    fn distance_from_origin(&self) -> f32 {
        (self.x.powi(2) + self.y.powi(2)).sqrt()
    }
}
```

### 方法中的不同泛型参数

方法的泛型参数可以与结构体的泛型参数不同：

```rust
struct Point<X1, Y1> {
    x: X1,
    y: Y1,
}

impl<X1, Y1> Point<X1, Y1> {
    fn mixup<X2, Y2>(self, other: Point<X2, Y2>) -> Point<X1, Y2> {
        Point {
            x: self.x,
            y: other.y,
        }
    }
}
```

## 泛型的性能

使用泛型不会导致运行时性能损失。Rust通过在编译时进行**单态化(monomorphization)**来实现这一点：

1. 编译器查看所有使用泛型代码的地方
2. 为每个具体类型生成特化的代码
3. 替换泛型为具体类型

例如：

```rust
let integer = Some(5);
let float = Some(5.0);
```

编译器会生成类似于以下代码：

```rust
enum Option_i32 {
    Some(i32),
    None,
}

enum Option_f64 {
    Some(f64),
    None,
}

fn main() {
    let integer = Option_i32::Some(5);
    let float = Option_f64::Some(5.0);
}
```

这意味着使用泛型的代码与为每种类型编写特定代码的运行效率相同，但代码更加简洁和可维护。

## 常见泛型集合

Rust标准库中的许多集合类型都是泛型的：

- `Vec<T>` - 动态数组
- `HashMap<K, V>` - 键值对映射
- `Option<T>` - 可选值
- `Result<T, E>` - 错误处理

这些泛型类型使标准库既灵活又高效。

## 总结

泛型是Rust中强大的工具，它们：

1. 允许编写可重用的代码
2. 在编译时保持类型安全
3. 不引入运行时开销
4. 是Rust类型系统的核心组成部分

掌握泛型是成为一名高效Rust程序员的关键步骤，它们与特征一起工作，提供了强大的抽象能力。