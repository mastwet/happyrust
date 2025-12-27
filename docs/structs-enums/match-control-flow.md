# Match控制流

Rust有一个极其强大的控制流构造称为`match`，它允许你将一个值与一系列**模式**进行比较，然后根据哪个模式匹配来执行代码。模式可以由字面值、变量名、通配符和许多其他东西组成；第19章将涵盖所有不同类型的模式及其作用。`match`的强大之处在于模式的表现力以及编译器确认所有可能的情况都已处理。

## 基本Match语法

让我们使用硬币作为例子来使用`match`！我们可以编写一个函数，它接受一个未知的美国硬币，并根据硬币分类机的工作方式类似，确定它是哪种硬币，并以美分为单位返回其值，如示例6-3所示。

```rust
enum Coin {
    Penny,
    Nickel,
    Dime,
    Quarter,
}

fn value_in_cents(coin: Coin) -> u8 {
    match coin {
        Coin::Penny => 1,
        Coin::Nickel => 5,
        Coin::Dime => 10,
        Coin::Quarter => 25,
    }
}
```

让我们分解`value_in_cents`函数中的`match`。首先，我们列出`match`关键字，后跟要比较的值，在本例中是`coin`。这个值的类型是`Coin`枚举，我们之前定义过。

接下来是`match`的**分支**。一个分支有两个部分：一个模式和`=>`运算符，然后是要运行的代码。每个分支用逗号分隔。

## 绑定值的模式

`match`分支的一个有用特性是它们可以绑定到匹配值的部分。这是我们如何从枚举变体中提取值的方式。

让我们更改枚举的一个变体，使其持有数据。从1999年到2008年，美国在不同面铸造了带有50个州设计之一的25美分硬币。没有其他硬币获得州设计，所以只有25美分硬币有这个额外值。我们可以通过更改`Quarter`变体来包含一个`UsState`值，将此信息添加到我们的枚举中，如示例6-4所示。

```rust
#[derive(Debug)]
enum UsState {
    Alabama,
    Alaska,
    // --snip--
}

enum Coin {
    Penny,
    Nickel,
    Dime,
    Quarter(UsState),
}

fn value_in_cents(coin: Coin) -> u8 {
    match coin {
        Coin::Penny => 1,
        Coin::Nickel => 5,
        Coin::Dime => 10,
        Coin::Quarter(state) => {
            println!("来自{:?}州的25美分硬币！", state);
            25
        }
    }
}
```

让我们想象一个朋友试图收集所有50个州25美分硬币。当我们按硬币类型分类零钱时，我们还会调用出每个25美分硬币所关联的州的名字，以便如果是我们朋友没有的那个，他们可以添加到他们的收藏中。

在`match`表达式中，我们添加了一个名为`state`的变量到匹配`Coin::Quarter(state)`的模式中。当`Coin::Quarter`匹配时，`state`变量将绑定到该25美分硬币的州值。然后我们可以在该分支的代码中使用`state`变量，如`println!`表达式所示。

如果我们要调用`value_in_cents(Coin::Quarter(UsState::Alaska))`，`coin`将是`Coin::Quarter(UsState::Alaska)`。当我们将其与每个`match`分支的模式进行比较时，没有一个会匹配，直到我们达到`Coin::Quarter(state)`。此时，`state`的绑定将是值`UsState::Alaska`。然后我们可以在`println!`表达式中使用该绑定，从而从`Coin`枚举的`Quarter`变体中获取内部的州值。

## 匹配Option<T>

在上一节中，我们想要从`Some`情况中获取内部的`T`值；我们也可以使用`match`来处理`Option<T>`，就像我们对`Coin`枚举所做的那样。我们将比较枚举的变体，而不是比较硬币。

让我们编写一个函数，它接受一个`Option<i32>`，如果里面有值，则加1；如果没有值，则返回`None`。这个功能很容易使用`match`编写，如示例6-5所示。

```rust
fn plus_one(x: Option<i32>) -> Option<i32> {
    match x {
        None => None,
        Some(i) => Some(i + 1),
    }
}
```

让我们更详细地检查`plus_one`的第一次执行。当我们调用`plus_one(five)`时，`plus_one`函数体中的变量`x`将具有值`Some(5)`。然后我们将该值与每个`match`分支的模式进行比较：

```rust
Some(5)
```

`Some(5)`值不匹配`None`模式，所以我们继续到下一个分支：

```rust
Some(i) => Some(i + 1),
```

`Some(5)`是否匹配`Some(i)`模式？是的，它匹配！变体相同，并且`i`绑定到`Some`中包含的值，所以`i`采用值`5`。该分支中的代码然后执行，将1加到`i`的值上，并创建一个包含总数`6`的新`Some`值。

现在让我们考虑`plus_one`的第二次调用，其中`x`是`None`。我们进入`match`并将`None`与第一个分支的模式进行比较：

```rust
None => None,
```

它匹配！没有值可以加到`None`上，也没有要提取的值，所以程序停止并返回右侧的`None`值。因为第一个分支匹配，其他分支不会被比较。

## Match必须是穷尽的

`match`的另一个重要方面是：分支的模式必须覆盖所有可能性。考虑我们`plus_one`函数的这个有bug的版本，它不会编译：

```rust
fn plus_one(x: Option<i32>) -> Option<i32> {
    match x {
        Some(i) => Some(i + 1),
    }
}
```

我们没有处理`None`情况，所以这段代码会导致一个bug。幸运的是，这是一个Rust知道如何捕获的bug。如果我们尝试编译这段代码，我们会得到这样的错误消息：

```text
error[E0004]: non-exhaustive patterns: `None` not covered
```

Rust知道我们没有覆盖所有可能的情况，甚至知道我们忘记了哪个模式：

```text
help: ensure that all possible cases are being handled by adding a match arm with a wildcard pattern or an explicit pattern as shown
   |
4 ~             Some(i) => Some(i + 1),
5 ~             None => todo!(),
   |
```

## 通配符模式和_占位符

使用枚举，我们还可以对几个特定值采取特殊操作，对所有其他值采取默认操作。想象我们正在实现一个游戏，如果你掷出3，你的玩家不会移动，而是会得到一顶新帽子。如果你掷出7，你的玩家会失去一顶帽子。对于所有其他值，你的玩家会在游戏板上移动该数字个格子。

这里有一个实现该逻辑的`match`：

```rust
fn main() {
    let dice_roll = 9;
    match dice_roll {
        3 => add_fancy_hat(),
        7 => remove_fancy_hat(),
        other => move_player(other),
    }

    fn add_fancy_hat() {}
    fn remove_fancy_hat() {}
    fn move_player(num_spaces: u8) {}
}
```

对于前两个分支，模式是字面值`3`和`7`。对于最后一个分支，模式是我们选择命名为`other`的变量。`other`分支的代码使用该变量通过将其传递给`move_player`函数。

此代码会编译，因为我们没有列出`u8`的所有可能值，最后一个模式将匹配所有其他值。这满足了`match`必须是穷尽的要求：必须至少有一个分支匹配任何可能的值。

如果你不想使用通配符模式中的值，Rust有一个特殊的模式`_`：它匹配任何值但不绑定到该值。这告诉Rust我们不会使用该值，所以Rust不会警告我们有一个未使用的变量。

让我们更改游戏规则：现在，如果你掷出3或7之外的任何值，你必须重新掷骰。我们可以使用`_`来表达这一点：

```rust
fn main() {
    let dice_roll = 9;
    match dice_roll {
        3 => add_fancy_hat(),
        7 => remove_fancy_hat(),
        _ => reroll(),
    }

    fn add_fancy_hat() {}
    fn remove_fancy_hat() {}
    fn reroll() {}
}
```

这个示例也满足了穷尽性要求，因为我们明确忽略了所有其他值。

## If Let简洁控制流

`if let`语法让你将`if`和`let`组合成一个更简洁的方式来处理匹配一个模式而忽略其余情况。考虑示例6-6中的程序，它在一个`config_max`变量中匹配一个`Option<u8>`值，但只想在值是`Some`变体时执行代码。

```rust
fn main() {
    let config_max = Some(3u8);
    match config_max {
        Some(max) => println!("最大值配置为{}", max),
        _ => (),
    }
}
```

如果值是`Some`，我们打印出`Some`变体中的值，通过将值绑定到变量`max`。我们不想对`None`值做任何事情。为了满足`match`表达式的要求，我们必须在处理完一个变体后添加`_ => ()`，这很烦人。

相反，我们可以使用`if let`以更短的方式编写：

```rust
fn main() {
    let config_max = Some(3u8);
    if let Some(max) = config_max {
        println!("最大值配置为{}", max);
    }
}
```

`if let`的语法接受一个模式和一个用等号分隔的表达式。它的工作方式与`match`相同，其中表达式被提供给`match`，模式是它的第一个分支。在本例中，模式是`Some(max)`，`max`绑定到`Some`中包含的值。然后我们可以在`if let`块的正文中使用`max`，就像我们在相应的`match`分支中使用它一样。`if let`块中的代码仅在值匹配模式时运行。

使用`if let`意味着更少的输入、更少的缩进和更少的样板代码。然而，你失去了`match`强制执行的穷尽性检查。在`match`和`if let`之间选择取决于你在特定情况下在做什么。

## Let Else控制流

我们可以包含一个`else`与`if let`一起使用。与`if let`对应的`else`中的代码块与`match`表达式中`_`情况对应的代码块相同。

让我们使用`Coin`枚举定义，其中`Quarter`变体也持有一个`UsState`值。如果我们想要计算所有非25美分硬币，同时宣布25美分硬币的州，我们可以使用带有`match`的表达式，如示例6-6所示：

```rust
fn main() {
    let mut count = 0;
    match coin {
        Coin::Quarter(state) => println!("来自{:?}州的25美分硬币！", state),
        _ => count += 1,
    }
}
```

或者我们可以使用带有`else`的`if let`表达式，如示例6-7所示：

```rust
fn main() {
    let mut count = 0;
    if let Coin::Quarter(state) = coin {
        println!("来自{:?}州的25美分硬币！", state);
    } else {
        count += 1;
    }
}
```

## 使用Let Else保持"快乐路径"

一个常见的模式是执行一些计算当值存在时，否则返回默认值。继续我们硬币的例子，如果我们想说一些有趣的话，取决于25美分硬币上的州有多老，我们可能会在`UsState`上引入一个方法来检查州的年龄，如示例6-8所示。

```rust
impl UsState {
    fn existed_in(&self, year: u16) -> bool {
        match self {
            UsState::Alabama => year >= 1819,
            UsState::Alaska => year >= 1959,
            // -- snip --
        }
    }
}
```

然后我们可能使用`if let`来匹配硬币的类型，引入一个`state`变量在条件体中，如示例6-7所示：

```rust
fn describe_state_quarter(coin: Coin) -> Option<String> {
    if let Coin::Quarter(state) = coin {
        if state.existed_in(1900) {
            Some(format!("{:?}非常古老，对美国来说！", state))
        } else {
            Some(format!("{:?}相对较新。", state))
        }
    } else {
        None
    }
}
```

这变得有点难以跟进，因为工作被推入`if let`语句的正文中，如果工作要做更复杂，可能很难准确理解顶层分支如何关联。我们也可以利用表达式产生一个值的事实，或者像示例6-8那样提前返回。

示例6-8看起来像示例6-7，但使用`if let`来产生一个值或提前返回：

```rust
fn describe_state_quarter(coin: Coin) -> Option<String> {
    let state = if let Coin::Quarter(state) = coin {
        state
    } else {
        return None;
    };

    if state.existed_in(1900) {
        Some(format!("{:?}非常古老，对美国来说！", state))
    } else {
        Some(format!("{:?}相对较新。", state))
    }
}
```

这有点烦人，因为`if let`的一个分支产生一个值，另一个分支从函数中完全返回。为了使这个常见模式更简洁地表达，Rust有`let...else`。`let...else`语法接受左侧的模式和右侧的表达式，非常类似于`if let`，但它没有`if`分支，只有`else`分支。如果模式匹配，它将把模式中的值绑定到外部作用域中。如果模式**不**匹配，程序将流入`else`分支，该分支必须从函数中返回。

在示例6-9中，你可以看到当使用`let...else`代替示例6-8中的`if let`时，示例6-8看起来如何。注意它如何在函数体的主流程中"保持在快乐路径"上，而没有`if let`的显著不同控制流：

```rust
fn describe_state_quarter(coin: Coin) -> Option<String> {
    let Coin::Quarter(state) = coin else {
        return None;
    };

    if state.existed_in(1900) {
        Some(format!("{:?}非常古老，对美国来说！", state))
    } else {
        Some(format!("{:?}相对较新。", state))
    }
}
```

## 总结

`match`表达式是Rust中处理枚举的主要方式。它允许你基于值的不同变体运行不同的代码，并确保你处理了所有可能的情况。`if let`和`let...else`提供了更简洁的语法，用于当你只关心处理特定模式而忽略其他情况时。

这些控制流构造使Rust代码既安全又富有表现力，让你自信地处理各种情况而不担心遗漏某些情况。