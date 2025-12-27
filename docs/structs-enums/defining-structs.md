# 定义结构体

结构体（struct）是Rust中用于组织相关数据的主要方式之一。与元组类似，结构体可以包含不同类型的数据，但与元组不同的是，结构体为每个数据字段提供了名称，使代码更清晰、更易理解。

## 什么是结构体

结构体是一种自定义数据类型，允许你将相关值组合在一起并命名。如果你熟悉面向对象语言，结构体类似于对象的数据属性。

## 定义结构体

要定义结构体，使用`struct`关键字后跟结构体名称，然后在花括号内定义字段的名称和类型。例如，下面是一个存储用户账户信息的结构体：

```rust
struct User {
    active: bool,
    username: String,
    email: String,
    sign_in_count: u64,
}
```

结构体的名称应该描述所组合数据的意义。每个字段的格式为`名称: 类型`，用逗号分隔。

## 创建结构体实例

定义结构体后，我们可以通过为每个字段指定具体值来创建该结构体的实例：

```rust
fn main() {
    let user1 = User {
        active: true,
        username: String::from("someusername123"),
        email: String::from("someone@example.com"),
        sign_in_count: 1,
    };
}
```

## 访问结构体字段

要访问结构体的特定值，使用点号表示法：

```rust
fn main() {
    let user1 = User {
        active: true,
        username: String::from("someusername123"),
        email: String::from("someone@example.com"),
        sign_in_count: 1,
    };

    // 访问email字段
    println!("用户邮箱: {}", user1.email);
}
```

## 可变结构体

如果实例是可变的，我们可以使用点号表示法并赋值来更改字段的值：

```rust
fn main() {
    let mut user1 = User {
        active: true,
        username: String::from("someusername123"),
        email: String::from("someone@example.com"),
        sign_in_count: 1,
    };

    // 修改email字段
    user1.email = String::from("anotheremail@example.com");
}
```

注意：整个实例必须是可变的；Rust不允许只标记某些字段为可变。

## 字段初始化简写语法

当函数参数名与结构体字段名相同时，可以使用字段初始化简写语法：

```rust
fn build_user(email: String, username: String) -> User {
    User {
        active: true,
        username,  // 字段初始化简写
        email,      // 字段初始化简写
        sign_in_count: 1,
    }
}

fn main() {
    let user1 = build_user(
        String::from("someone@example.com"),
        String::from("someusername123")
    );
}
```

## 从其他实例创建新实例

结构体更新语法允许我们基于其他实例创建新实例，但更改某些字段的值：

```rust
fn main() {
    let user1 = User {
        active: true,
        username: String::from("someusername123"),
        email: String::from("someone@example.com"),
        sign_in_count: 1,
    };

    // 使用结构体更新语法
    let user2 = User {
        email: String::from("another@example.com"),
        ..user1
    };
}
```

`..user1`语法表示剩余字段应与`user1`实例中的字段具有相同的值。注意：结构体更新语法使用`=`，这会移动数据，就像我们在"变量与数据交互：移动"一节中看到的那样。

## 元组结构体

Rust还支持类似于元组的结构体，称为**元组结构体**。元组结构体有结构体名称提供的额外含义，但没有与其字段关联的名称；它们只有字段的类型。

元组结构体在你想要给整个元组一个名称并使元组成为与其它元组不同的类型时很有用。当你命名每个字段时，使用常规结构体会很冗长。

要定义元组结构体，以`struct`关键字开头，后跟结构体名称，然后是元组中的类型：

```rust
struct Color(i32, i32, i32);
struct Point(i32, i32, i32);

fn main() {
    let black = Color(0, 0, 0);
    let origin = Point(0, 0, 0);
}
```

注意：`black`和`origin`值是不同的类型，因为它们是不同元组结构体的实例。每个定义的结构体都是其自己的类型，即使结构体内的字段可能具有相同的类型。

## 类单元结构体

你也可以定义没有任何字段的结构体！这些被称为**类单元结构体**，因为它们的行为类似于`()`单元类型。类单元结构体在你需要在某个类型上实现trait但不想在该类型中存储任何数据时很有用。

```rust
struct AlwaysEqual;

fn main() {
    let subject = AlwaysEqual;
}
```

## 结构体数据的所有权

在`User`结构体定义中，我们使用了拥有的`String`类型而不是`&str`字符串切片类型。这是一个深思熟虑的选择，因为我们希望此结构体的每个实例拥有其所有数据，并且该数据在整个结构体有效期间都有效。

结构体也可以存储由其他内容拥有的数据的引用，但要这样做需要使用**生命周期**，这是Rust的一个功能，我们将在第10章讨论。生命周期确保结构体引用的数据在整个结构体有效期间都有效。

让我们尝试在结构体中存储引用而不指定生命周期：

```rust
struct User {
    active: bool,
    username: &str,  // 这会导致错误
    email: &str,     // 这会导致错误
    sign_in_count: u64,
}

fn main() {
    let user1 = User {
        active: true,
        username: "someusername123",
        email: "someone@example.com",
        sign_in_count: 1,
    };
}
```

编译器会抱怨它需要生命周期说明符：

```text
error[E0106]: missing lifetime specifier
 --> src/main.rs:3:15
  |
3 |     username: &str,
  |               ^ expected named lifetime parameter
  |
help: consider introducing a named lifetime parameter
  |
1 ~ struct User<'a> {
2 |     active: bool,
3 ~     username: &'a str,
  |
help: consider introducing a named lifetime parameter
  |
1 ~ struct User<'a> {
2 |     active: bool,
3 ~     email: &'a str,
  |
```

在第10章中，我们将讨论如何修复这些错误，以便我们可以在结构体中存储引用。现在，我们通过使用像`String`这样的拥有类型而不是像`&str`这样的引用来修复这些错误。

## 打印结构体

能够在我们调试程序时打印结构体实例并查看其所有字段的值会很有用。下面的代码尝试使用`println!`宏：

```rust
struct Rectangle {
    width: u32,
    height: u32,
}

fn main() {
    let rect1 = Rectangle {
        width: 30,
        height: 50,
    };

    println!("rect1 is {}", rect1);
}
```

这不会工作，因为Rust不知道如何显示`Rectangle`类型。我们会得到这个核心信息的错误：

```text
error[E0277]: `Rectangle` doesn't implement `std::fmt::Display`
```

`println!`宏默认使用`Display`格式，这是为直接终端用户消费准备的输出格式。原始类型有默认的`Display`实现，但结构体没有。

让我们使用调试格式`{:?}`：

```rust
#[derive(Debug)]
struct Rectangle {
    width: u32,
    height: u32,
}

fn main() {
    let rect1 = Rectangle {
        width: 30,
        height: 50,
    };

    println!("rect1 is {:?}", rect1);
}
```

现在，当我们运行程序时，我们会看到这样的输出：

```text
rect1 is Rectangle { width: 30, height: 50 }
```

对于更大的结构体，使用`{:#?}`而不是`{:?}`可以使输出更易读：

```text
rect1 is Rectangle {
    width: 30,
    height: 50,
}
```

另一个使用`Debug`格式打印值的方法是使用`dbg!`宏。`dbg!`宏获取表达式的所有权（与`println!`相反，它获取引用），打印该`dbg!`宏调用出现的文件和行号以及该表达式的结果值，然后返回值的所有权。

```rust
#[derive(Debug)]
struct Rectangle {
    width: u32,
    height: u32,
}

fn main() {
    let scale = 2;
    let rect1 = Rectangle {
        width: dbg!(30 * scale),  // 打印调试信息
        height: 50,
    };

    dbg!(&rect1);  // 打印调试信息
}
```

`dbg!`宏在你试图弄清楚代码在做什么时真的很有用！

## 方法语法

**方法**与函数类似：我们用`fn`关键字和名称声明它们，它们可以有参数和返回值，并且包含一些在从别处调用方法时运行的代码。与函数不同，方法是在结构体（或枚举或trait对象，我们将在第6章和第18章分别讨论）的上下文中定义的，并且它们的第一个参数总是`self`，表示调用方法的结构体实例。

### 定义方法

让我们将`area`函数变更为接受`Rectangle`实例作为参数的`Rectangle`结构体上的方法，如示例5-13所示：

```rust
#[derive(Debug)]
struct Rectangle {
    width: u32,
    height: u32,
}

impl Rectangle {
    fn area(&self) -> u32 {
        self.width * self.height
    }
}

fn main() {
    let rect1 = Rectangle {
        width: 30,
        height: 50,
    };

    println!(
        "矩形的面积是{}平方像素。",
        rect1.area()
    );
}
```

要定义`Rectangle`上下文中的函数，我们以`Rectangle`的`impl`（实现）块开始。此`impl`块中的所有内容都将与`Rectangle`类型相关联。然后我们将`area`函数移至`impl`花括号内，并将第一个（也是本例中唯一的）参数更改为签名和正文各处的`self`。在`main`中，我们调用`area`函数并传递`rect1`作为参数，我们可以改为使用**方法语法**在我们的`Rectangle`实例上调用`area`方法。方法语法跟在实例后面：我们添加一个点，后跟方法名称、圆括号和任何参数。

在`area`的签名中，我们使用`&self`而不是`rectangle: &Rectangle`。`&self`实际上是`self: &Self`的简写。在`impl`块内，类型`Self`是`impl`块所针对类型的别名。方法必须有一个名为`self`的`Self`类型作为其第一个参数，所以Rust允许你仅在第一个参数位置用名称`self`缩写。注意，我们仍需在`self`简写前使用`&`来表示此方法借用`Self`实例，就像我们在`rectangle: &Rectangle`中所做的那样。方法可以获取`self`的所有权、借用`self`不可变地，或者借用`self`可变地，就像它们可以是任何其他参数一样。

我们在这里选择`&self`的原因与我们在函数版本中使用`&Rectangle`的原因相同：我们不想获取所有权，我们只想读取结构体中的数据，而不是写入它。如果我们想要更改调用方法作为方法功能一部分的实例，我们会使用`&mut self`作为第一个参数。仅使用`self`作为第一个参数并因此获取实例所有权的方法很少；这种技术通常在方法将`self`转换为其他内容并希望防止调用者在转换后使用原始实例时使用。

使用方法而不是函数的主要原因，除了提供方法语法和不必在每个方法的签名中重复`self`的类型外，还在于组织。我们将所有可以用类型的实例执行的操作放在一个`impl`块中，而不是让未来用户我们提供的代码在库的各个位置搜索`Rectangle`的功能。

### 带有更多参数的方法

让我们通过在`Rectangle`上实现第二个方法来练习使用方法。这次，我们希望一个`Rectangle`实例接受另一个`Rectangle`实例，如果第二个`Rectangle`可以完全容纳在`self`（第一个`Rectangle`）内，则返回`true`；否则，它应返回`false`。也就是说，一旦我们定义了`can_hold`方法，我们希望能够编写如示例5-14所示的程序。

```rust
#[derive(Debug)]
struct Rectangle {
    width: u32,
    height: u32,
}

impl Rectangle {
    fn area(&self) -> u32 {
        self.width * self.height
    }

    fn can_hold(&self, other: &Rectangle) -> bool {
        self.width > other.width && self.height > other.height
    }
}

fn main() {
    let rect1 = Rectangle {
        width: 30,
        height: 50,
    };
    let rect2 = Rectangle {
        width: 10,
        height: 40,
    };
    let rect3 = Rectangle {
        width: 60,
        height: 45,
    };

    println!("rect1能容纳rect2吗？ {}", rect1.can_hold(&rect2));
    println!("rect1能容纳rect3吗？ {}", rect1.can_hold(&rect3));
}
```

期望的输出如下所示，因为`rect2`的两个维度都小于`rect1`的维度，但`rect3`比`rect1`宽：

```text
rect1能容纳rect2吗？ true
rect1能容纳rect3吗？ false
```

### 关联函数

`impl`块中定义的所有函数都被称为**关联函数**，因为它们与`impl`关键字后的类型相关联。我们可以定义没有`self`作为其第一个参数（因此不是方法）的关联函数，因为它们不需要类型的实例来工作。我们已经使用过一个这样的函数：`String`类型上的`String::from`函数。

不是方法的关联函数通常用于将返回结构体新实例的构造函数。这些通常被称为`new`，但`new`不是特殊名称，也不是语言内置的。例如，我们可以提供一个名为`square`的关联函数，它将有一个维度参数并将其同时用作宽度和高度，从而更容易创建正方形`Rectangle`而不是必须两次指定相同的值：

```rust
#[derive(Debug)]
struct Rectangle {
    width: u32,
    height: u32,
}

impl Rectangle {
    fn square(size: u32) -> Self {
        Self {
            width: size,
            height: size,
        }
    }
}

fn main() {
    let sq = Rectangle::square(3);
}
```

返回类型和函数体中的`Self`关键字是`impl`关键字后类型的别名。要调用此关联函数，我们使用结构体名称和`::`语法；`let sq = Rectangle::square(3);`是一个示例。此函数由结构体命名空间，`::`语法用于关联函数和模块创建的命名空间。我们将在第7章讨论模块。

### 多个impl块

每个结构体允许有多个`impl`块。例如，示例5-15等同于示例5-16，其中每个方法都在自己的`impl`块中：

```rust
#[derive(Debug)]
struct Rectangle {
    width: u32,
    height: u32,
}

impl Rectangle {
    fn area(&self) -> u32 {
        self.width * self.height
    }
}

impl Rectangle {
    fn can_hold(&self, other: &Rectangle) -> bool {
        self.width > other.width && self.height > other.height
    }
}
```

这里没有理由将这些方法分离到多个`impl`块中，但这是有效语法。我们将在第10章看到多个`impl`块有用的案例，届时我们将讨论泛型和trait。

## 总结

结构体让你创建对域有意义的自定义类型。通过使用结构体，你可以保持相关数据连接在一起，并为每个数据命名，使代码清晰。在`impl`块中，你可以定义与类型关联的函数，而方法是让你指定类型实例行为的一种关联函数。

但结构体不是创建自定义类型的唯一方式：让我们转向Rust的枚举功能，为你的工具箱添加另一个工具。