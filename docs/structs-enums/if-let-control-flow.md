# If Let简洁控制流

`if let`语法让你将`if`和`let`组合成一个更简洁的方式来处理匹配一个模式而忽略其余情况。考虑示例6-6中的程序，它在一个`config_max`变量中匹配一个`Option<u8>`值，但只想在值是`Some`变体时执行代码。

## 基本If Let语法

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

## If Let与Else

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

## 何时使用If Let

如果你有一个情况，你的程序逻辑在处理特定模式时很繁琐，但你需要处理所有其他情况，那么`match`可能是更好的选择。另一方面，如果你只关心处理一种特定模式而忽略所有其他情况，`if let`是一个很好的选择。

`if let`在以下情况下特别有用：
- 当你只关心`Option`的`Some`情况时
- 当你从枚举中提取数据但只关心一种特定变体时
- 当你想要简化代码并明确表示你只处理特定情况时

## 总结

`if let`和`let...else`是Rust中处理枚举的强大工具，提供了比完整的`match`表达式更简洁的语法。它们让你专注于你关心的特定情况，同时保持代码清晰和可读。

选择在`match`和`if let`之间取决于你的具体需求和你想要表达的明确性。`match`提供了穷尽性检查，而`if let`提供了简洁性。