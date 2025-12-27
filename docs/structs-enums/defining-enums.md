# 定义枚举

在结构体为你提供将相关字段和数据组合在一起的方式的同时，**枚举**让你能够定义一个类型，通过枚举其可能的**变体**来表示一个值。

## 为什么使用枚举

让我们考虑一个我们可能想在代码中表示的情况。假设我们需要处理IP地址。目前，有两个主要标准用于IP地址：IPv4和IPv6。因为这些是我们的程序可能遇到的唯一可能性，我们可以枚举所有可能的变体，这就是枚举名称的由来。

任何IP地址要么是IPv4地址，要么是IPv6地址，但不能同时是两者。IP地址的这个属性使枚举数据结构变得合适，因为枚举值只能是其变体之一。IPv4和IPv6地址本质上都是IP地址，所以当代码处理适用于任何类型IP地址的情况时，应将它们视为相同类型。

## 定义简单枚举

我们可以通过定义一个`IpAddrKind`枚举并列出IP地址可能的种类`V4`和`V6`来表达这个概念：

```rust
enum IpAddrKind {
    V4,
    V6,
}
```

## 创建枚举实例

我们可以创建每个变体的实例，如下所示：

```rust
fn main() {
    let four = IpAddrKind::V4;
    let six = IpAddrKind::V6;

    route(IpAddrKind::V4);
    route(IpAddrKind::V6);
}

fn route(ip_kind: IpAddrKind) {}
```

注意，枚举的变体在其标识符下命名，我们使用双冒号来分隔两者。这样，`IpAddrKind::V4`和`IpAddrKind::V6`的值都是相同的类型：`IpAddrKind`。然后，例如，我们可以定义一个接受任何`IpAddrKind`的函数。

## 将数据附加到枚举变体

枚举的真正强大之处在于我们可以将数据直接放入每个变体中。让我们改进我们的`IpAddr`枚举，使`V4`和`V6`变体都有关联的`String`值：

```rust
enum IpAddr {
    V4(String),
    V6(String),
}

fn main() {
    let home = IpAddr::V4(String::from("127.0.0.1"));
    let loopback = IpAddr::V6(String::from("::1"));
}
```

我们将数据直接附加到每个枚举变体，所以不需要额外的结构体。这里，枚举变体的名称也成为一个构造实例的函数。也就是说，`IpAddr::V4()`是一个接受`String`参数并返回`IpAddr`类型实例的函数调用。我们通过定义枚举自动获得这个构造函数。

枚举的另一个优势是每个变体可以具有不同类型和数量的关联数据。IPv4地址将始终具有四个数值分量，值在0到255之间。如果我们想将`V4`地址存储为四个`u8`值但仍将`V6`地址表示为一个`String`值，使用结构体将无法做到。枚举可以轻松处理这种情况：

```rust
enum IpAddr {
    V4(u8, u8, u8, u8),
    V6(String),
}

fn main() {
    let home = IpAddr::V4(127, 0, 0, 1);
    let loopback = IpAddr::V6(String::from("::1"));
}
```

## 不同数据类型的变体

让我们看另一个枚举示例6-2，这个枚举的变体中嵌入了各种类型：

```rust
enum Message {
    Quit,
    Move { x: i32, y: i32 },
    Write(String),
    ChangeColor(i32, i32, i32),
}
```

这个枚举有四个不同类型的变体：

- `Quit`：完全没有关联数据
- `Move`：有命名字段，像结构体一样
- `Write`：包含一个单独的`String`
- `ChangeColor`：包含三个`i32`值

定义带有像示例6-2中变体的枚举类似于定义不同种类的结构体定义，只是枚举不使用`struct`关键字，所有变体都在`Message`类型下组合在一起。

以下结构体可以保存与前面枚举变体相同的数据：

```rust
struct QuitMessage; // 单元结构体
struct MoveMessage {
    x: i32,
    y: i32,
}
struct WriteMessage(String); // 元组结构体
struct ChangeColorMessage(i32, i32, i32); // 元组结构体
```

但如果我们使用不同的结构体，每个都有自己的类型，我们就不能像使用`Message`枚举那样轻松地定义一个可以接受任何这些消息类型的函数。这就是为什么`Message`枚举是一个单一类型的原因。

## 枚举方法

正如我们可以使用`impl`为结构体定义方法一样，我们也可以为枚举定义方法。这里有一个我们可以为`Message`枚举定义的名为`call`的方法：

```rust
impl Message {
    fn call(&self) {
        // 方法体将在这里定义
    }
}

fn main() {
    let m = Message::Write(String::from("hello"));
    m.call();
}
```

方法体的`self`将是我们调用方法时所在的值。在本例中，`self`将是`Message::Write("hello")`。

## Option枚举

让我们看看标准库中另一个非常常见且有用的枚举：`Option`。

### Option枚举及其相对于null值的优势

本章探讨了`Option`的研究，这是标准库定义的另一个枚举。`Option`类型编码了一个非常常见的场景，其中值可以是某物或可以是空。

例如，如果你请求非空列表的第一个项目，你会得到一个值。如果你请求空列表的第一个项目，你会得到空。用类型系统的术语表达这个概念意味着编译器可以检查你是否处理了应该处理的所有情况；这个功能可以防止其他语言中极其常见的错误。

编程语言设计通常从你包含的功能角度思考，但你排除的功能也很重要。Rust没有许多其他语言具有的**null**特性。**Null**是一个表示那里没有值的值。在具有null的语言中，变量可以始终处于两种状态之一：null或非null。

在他的2009年演讲"Null引用：十亿美元的错误"中，null的发明者Tony Hoare这样说：

> 我称它为我十亿美元的错误。那时，我正在为面向对象语言设计第一个全面的类型系统。我的目标是确保所有引用的使用都是绝对安全的，检查由编译器自动执行。但我无法抗拒放入空引用的诱惑，仅仅因为它太容易实现。这导致了无数错误、漏洞和系统崩溃，在过去四十年中可能造成了十亿美元的痛苦和损害。

null值的问题在于，如果你尝试将null值用作非null值，你会得到某种错误。由于这个null或非null属性是普遍存在的，犯这种错误极其容易。

然而，null试图表达的概念仍然是一个有用的概念：null是一个当前因某种原因无效或不存在的值。

问题不真正在于概念，而在于特定的实现。正如这样，Rust没有null，但它有一个可以编码值存在或不存在概念的枚举。这个枚举是`Option<T>`，它由标准库定义如下：

```rust
enum Option<T> {
    None,
    Some(T),
}
```

`Option<T>`枚举非常有用，它甚至包含在prelude中；你不需要显式将其引入作用域。它的变体也包含在prelude中：你可以直接使用`Some`和`None`，而不需要`Option::`前缀。`Option<T>`枚举仍然只是一个常规枚举，`Some(T)`和`None`仍然是`Option<T>`类型的变体。

`<T>`语法是我们尚未讨论过的Rust的一个特性。它是一个泛型类型参数，我们将在第10章更详细地介绍泛型。现在，你只需要知道`<T>`意味着`Option`枚举的`Some`变体可以持有任何类型的一段数据，并且每个替代`T`的具体类型使整体`Option<T>`类型成为一个不同的类型。以下是使用`Option`值保存数字类型和字符类型的示例：

```rust
fn main() {
    let some_number = Some(5);
    let some_char = Some('e');

    let absent_number: Option<i32> = None;
}
```

`some_number`的类型是`Option<i32>`。`some_char`的类型是`Option<char>`，这是一个不同的类型。Rust可以推断这些类型，因为我们在`Some`中指定了一个值。对于`absent_number`，Rust要求我们标注整体`Option`类型：编译器无法推断匹配`Some`变体将持有的类型，仅通过查看`None`值。这里，我们告诉Rust我们希望`absent_number`的类型是`Option<i32>`。

### Option的类型安全优势

简而言之，因为`Option<T>`和`T`（其中`T`可以是任何类型）是不同的类型，编译器不会让我们将`Option<T>`值当作肯定是有效值来使用。例如，这段代码不会编译，因为它试图将`i8`与`Option<i8>`相加：

```rust
fn main() {
    let x: i8 = 5;
    let y: Option<i8> = Some(5);

    let sum = x + y; // 这会导致编译错误
}
```

如果我们运行这段代码，我们会得到这样的错误消息：

```text
error[E0277]: cannot add `Option<i8>` to `i8`
```

简而言之，当你有一个`Option<T>`类型的值时，在使用它之前，你必须显式处理值是空的情况。当你有一个不是`Option<T>`类型的值时，你可以放心地假设值不是null。这是Rust为限制null的普遍性并增加Rust代码安全性而做出的深思熟虑的设计决定。

## 总结

枚举让你能够创建自定义类型，这些类型可以是一组枚举值中的一个。我们展示了如何定义枚举，如何将数据放入枚举变体中，以及如何使用`match`表达式来处理不同的枚举变体。

`Option<T>`枚举特别有用，因为它帮助你以类型安全的方式处理可能为空的情况，防止其他语言中与null值相关的常见错误。

在下一章中，我们将学习如何使用`match`表达式来处理枚举值，以及如何使用`if let`语法作为处理枚举的更简洁方式。