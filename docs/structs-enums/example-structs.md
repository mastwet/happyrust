# 结构体示例程序

让我们通过一个实际的例子来理解结构体的用法。我们将编写一个程序来计算矩形的面积，从使用单独变量开始，然后重构程序直到使用结构体。

## 使用单独变量

首先，让我们创建一个新的二进制项目，名为`rectangles`，它将接受以像素为单位的矩形的宽度和高度，并计算矩形的面积。示例5-8展示了在我们的项目的`src/main.rs`中执行此操作的一种方式：

```rust
fn main() {
    let width1 = 30;
    let height1 = 50;

    println!(
        "矩形的面积是{}平方像素。",
        area(width1, height1)
    );
}

fn area(width: u32, height: u32) -> u32 {
    width * height
}
```

现在，运行这个程序：

```bash
$ cargo run
   Compiling rectangles v0.1.0 (file:///projects/rectangles)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.42s
     Running `target/debug/rectangles`
矩形的面积是1500平方像素。
```

这段代码成功计算出了矩形的面积，但我们可以做更多来使代码更清晰、更易读。

## 使用元组重构

`area`函数的问题在于其签名：

```rust
fn area(width: u32, height: u32) -> u32 {
    width * height
}
```

`area`函数应该计算一个矩形的面积，但函数签名中有两个参数，并没有明确表明这两个参数是相关的。在"元组类型"一节中讨论过，我们可以使用元组来将这两个值组合在一起。

示例5-9展示了使用元组的程序版本：

```rust
fn main() {
    let rect1 = (30, 50);

    println!(
        "矩形的面积是{}平方像素。",
        area(rect1)
    );
}

fn area(dimensions: (u32, u32)) -> u32 {
    dimensions.0 * dimensions.1
}
```

在某种程度上，这个程序更好：元组让我们添加了一点结构，我们现在只传递一个参数。但在另一方面，这个版本的可读性较差：元组没有为其元素命名，所以我们必须使用索引来访问宽度和高度，这使我们的计算不够明显。如果我们要在屏幕上绘制矩形，那么宽度和高度的顺序很重要，我们必须记住哪个是宽度（索引0），哪个是高度（索引1）。对于其他人来说，这更难弄清楚。

## 使用结构体重构

我们使用结构体来通过为数据添加含义来改进代码。我们可以将使用的元组转换为具有名称各部分的结构体，如示例5-10所示：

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

    println!(
        "矩形的面积是{}平方像素。",
        area(&rect1)
    );
}

fn area(rectangle: &Rectangle) -> u32 {
    rectangle.width * rectangle.height
}
```

这里，我们定义了一个结构体并命名为`Rectangle`。在花括号内，我们将字段定义为`width`和`height`，两者都是`u32`类型。然后，在`main`中，我们创建了一个特定的`Rectangle`实例，宽度为30，高度为50。

我们的`area`函数现在定义有一个参数，类型为`&Rectangle`（一个对`Rectangle`结构体的不可变借用）。正如第4章提到的，我们希望借用结构体而不是获取其所有权。这样，`main`保留其所有权，可以继续使用`rect1`，这就是我们在函数签名和调用函数时使用`&`的原因。`area`函数访问`Rectangle`实例的`width`和`height`字段（注意，访问借用的结构体实例的字段不会移动字段值，这就是为什么我们经常看到结构体的借用）。

`area`函数的签名现在确切地表达了它的含义：计算`Rectangle`的面积，使用其`width`和`height`字段。这传达了宽度和高度是相关的，并且它为这些值提供了描述性名称，而不是使用元组索引值`0`和`1`。这是为了清晰性的一次胜利。

## 添加实用功能

能够在调试程序时打印`Rectangle`实例并查看其所有字段的值会很有用。示例5-11尝试使用`println!`宏：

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

    println!("rect1是{}", rect1);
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

    println!("rect1是{:?}", rect1);
}
```

现在，当我们运行程序时，我们会看到这样的输出：

```text
rect1是 Rectangle { width: 30, height: 50 }
```

对于更大的结构体，使用`{:#?}`而不是`{:?}`可以使输出更易读：

```text
rect1是 Rectangle {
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

## 添加更多方法

我们的`area`函数非常特定：它只计算矩形的面积。将此行为更紧密地与我们的`Rectangle`结构体关联起来会很有帮助，因为它不会对任何其他类型起作用。让我们看看如何将`area`函数转换为在`Rectangle`类型上定义的`area`**方法**。

示例5-15展示了在`Rectangle`上实现`area`方法：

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

这里，我们选择了将`area`方法命名为`area`，这没问题。在`impl`块内，我们将`area`函数移动到其中，并将第一个（也是本例中唯一的）参数更改为签名和正文各处的`self`。在`main`中，我们调用`area`函数并传递`rect1`作为参数，我们可以改为使用**方法语法**在我们的`Rectangle`实例上调用`area`方法。方法语法跟在实例后面：我们添加一个点，后跟方法名称、圆括号和任何参数。

在`area`的签名中，我们使用`&self`而不是`rectangle: &Rectangle`。`&self`实际上是`self: &Self`的简写。在`impl`块内，类型`Self`是`impl`块所针对类型的别名。方法必须有一个名为`self`的`Self`类型作为其第一个参数，所以Rust允许你仅在第一个参数位置用名称`self`缩写。注意，我们仍需在`self`简写前使用`&`来表示此方法借用`Self`实例，就像我们在`rectangle: &Rectangle`中所做的那样。方法可以获取`self`的所有权、借用`self`不可变地，或者借用`self`可变地，就像它们可以是任何其他参数一样。

## 带有更多参数的方法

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

## 关联函数

让我们为`Rectangle`添加一个关联函数，它接受一个尺寸参数并创建一个正方形：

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

    fn square(size: u32) -> Self {
        Self {
            width: size,
            height: size,
        }
    }
}

fn main() {
    let sq = Rectangle::square(3);
    println!("边长为{}的正方形面积为：{}", 3, sq.area());
}
```

`Self`关键字在返回类型和函数体中是`impl`关键字后类型的别名。要调用此关联函数，我们使用结构体名称和`::`语法；`let sq = Rectangle::square(3);`是一个示例。

## 完整示例

让我们将所有这些概念组合成一个完整的示例：

```rust
#[derive(Debug)]
struct Rectangle {
    width: u32,
    height: u32,
}

impl Rectangle {
    // 计算面积的方法
    fn area(&self) -> u32 {
        self.width * self.height
    }

    // 检查是否能容纳另一个矩形的方法
    fn can_hold(&self, other: &Rectangle) -> bool {
        self.width > other.width && self.height > other.height
    }

    // 创建正方形的关联函数
    fn square(size: u32) -> Self {
        Self {
            width: size,
            height: size,
        }
    }

    // 检查宽度是否大于0的方法
    fn is_wide(&self) -> bool {
        self.width > 0
    }
}

fn main() {
    // 创建不同大小的矩形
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

    // 使用方法
    println!("rect1的面积是：{}", rect1.area());
    println!("rect1能容纳rect2吗？ {}", rect1.can_hold(&rect2));
    println!("rect1能容纳rect3吗？ {}", rect1.can_hold(&rect3));
    println!("rect1的宽度大于0吗？ {}", rect1.is_wide());

    // 使用关联函数创建正方形
    let square = Rectangle::square(5);
    println!("边长为{}的正方形面积为：{}", 5, square.area());

    // 使用调试宏打印详细信息
    dbg!(&rect1);
    dbg!(&square);
}
```

这个例子展示了结构体的主要特性：
1. 定义结构体及其字段
2. 创建结构体实例
3. 访问和修改字段
4. 定义方法
5. 定义关联函数
6. 使用`#[derive(Debug)]`实现调试输出
7. 使用`dbg!`宏进行调试

## 总结

结构体是Rust中组织相关数据的主要方式。通过使用结构体，你可以：
- 将相关数据组合在一起并为其命名
- 定义方法来操作这些数据
- 定义关联函数来创建新实例
- 使用`#[derive(Debug)]`和`dbg!`宏来调试代码

这些特性使结构体成为构建清晰、可维护代码的强大工具。