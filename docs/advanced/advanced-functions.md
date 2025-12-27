# 高级函数与闭包

本部分将探索一些有关函数和闭包的高级特性，这包括函数指针以及返回闭包。

## 函数指针

我们讨论过了如何向函数传递闭包；也可以将普通函数传递给函数！这个技术在我们希望传递已经定义的函数而不是重新定义闭包作为参数时很有用。函数会被强制转换为 `fn` 类型（小写的 f），不要与闭包 trait 的 `Fn` 相混淆。`fn` 被称为 **函数指针**（function pointer）。通过函数指针允许我们使用函数作为其它函数的参数。

### 使用函数指针作为参数

指定参数为函数指针的语法类似于闭包，如示例所示，这里定义了一个 `add_one` 函数用于将其参数加一。`do_twice` 函数获取两个参数：一个指向任何获取一个 `i32` 参数并返回一个 `i32` 的函数指针，和一个 `i32` 值。`do_twice` 函数传入 `arg` 参数调用 `f` 函数两次，接着将两次函数调用的结果相加。`main` 函数使用 `add_one` 和 5 作为参数调用 `do_twice`。

```rust
fn add_one(x: i32) -> i32 {
    x + 1
}

fn do_twice(f: fn(i32) -> i32, arg: i32) -> i32 {
    f(arg) + f(arg)
}

fn main() {
    let answer = do_twice(add_one, 5);

    println!("The answer is: {answer}");
}
```

这段代码会打印出 `The answer is: 12`。`do_twice` 中的 `f` 被指定为一个接受一个 `i32` 参数并返回 `i32` 的 `fn`。接着就可以在 `do_twice` 函数体中调用 `f`。在 `main` 中，可以将函数名 `add_one` 作为第一个参数传递给 `do_twice`。

### 函数指针与闭包 trait 的区别

不同于闭包，`fn` 是一个类型而不是一个 trait，所以直接指定 `fn` 作为参数而不是声明一个带有 `Fn` 作为 trait bound 的泛型参数。

函数指针实现了所有三个闭包 trait（`Fn`、`FnMut` 和 `FnOnce`），所以总是可以在调用期望闭包的函数时传递函数指针作为参数。倾向于编写使用泛型和闭包 trait 的函数，这样它就能接受函数或闭包作为参数。

尽管如此，一个只期望接受 `fn` 而不接受闭包的情况的例子是与不存在闭包的外部代码交互时：C 语言的函数可以接受函数作为参数，但 C 语言没有闭包。

### 使用函数指针或闭包的例子

作为一个既可以使用内联定义的闭包又可以使用命名函数的例子，让我们看看一个标准库中 `Iterator` trait 提供的 `map` 方法的应用。使用 `map` 函数将一个数字 vector 转换为一个字符串 vector，就可以使用闭包，如示例所示：

```rust
let list_of_numbers = vec![1, 2, 3];
let list_of_strings: Vec<String> =
    list_of_numbers.iter().map(|i| i.to_string()).collect();
```

或者可以将函数作为 `map` 的参数来代替闭包，如示例所示：

```rust
let list_of_numbers = vec![1, 2, 3];
let list_of_strings: Vec<String> =
    list_of_numbers.iter().map(ToString::to_string).collect();
```

注意这里必须使用 "高级 trait" 部分讲到的完全限定语法，因为存在多个叫做 `to_string` 的函数。

这里使用了定义于 `ToString` trait 的 `to_string` 函数，标准库为所有实现了 `Display` 的类型实现了这个 trait。

### 使用枚举构造函数作为函数指针

回忆一下第六章 "枚举值" 部分中定义的每一个枚举成员也变成了一个构造函数。我们可以使用这些构造函数作为实现了闭包 trait 的函数指针，这意味着可以指定构造函数作为接受闭包的方法的参数，如示例所示：

```rust
enum Status {
    Value(u32),
    Stop,
}

let list_of_statuses: Vec<Status> = (0u32..20).map(Status::Value).collect();
```

这里，我们通过 `Status::Value` 的初始化函数，对 `map` 所作用的范围内每个 `u32` 值创建 `Status::Value` 实例。一些人倾向于函数式风格，一些人喜欢闭包。它们会编译成相同的代码，因此请选择对你来说更清晰的那一种。

## 返回闭包

闭包表现为 trait，这意味着不能直接返回闭包。对于大部分需要返回 trait 的场景中，可以使用实现了期望返回的 trait 的具体类型来替代函数的返回值。但是这不能用于闭包，因为它们没有一个可返回的具体类型；例如，当闭包从其作用域捕获任何值时，就不允许使用函数指针 `fn` 作为返回类型。

相反，可以正常地使用第十章所学的 `impl Trait` 语法。可以使用 `Fn`、`FnOnce` 和 `FnMut` 返回任何函数类型。例如，示例中的代码就可以正常工作。

```rust
fn returns_closure() -> impl Fn(i32) -> i32 {
    |x| x + 1
}
```

然而，如我们在 "闭包类型推断和注解" 中所注意到的，每一个闭包也有其独立的类型。如果你需要处理多个拥有相同签名但是不同实现的函数，就需要使用 trait 对象。考虑一下如果编写类似示例中所示代码会发生什么。

```rust
// This code does not compile!
fn main() {
    let handlers = vec![returns_closure(), returns_initialized_closure(123)];
    for handler in handlers {
        let output = handler(5);
        println!("{output}");
    }
}

fn returns_closure() -> impl Fn(i32) -> i32 {
    |x| x + 1
}

fn returns_initialized_closure(init: i32) -> impl Fn(i32) -> i32 {
    move |x| x + init
}
```

这里有两个函数，`returns_closure` 和 `returns_initialized_closure`，它们都返回 `impl Fn(i32) -> i32`。注意它们返回的闭包是不同的，即使它们实现了相同的类型。如果尝试编译这段代码，Rust 会告诉我们这不可行：

```text
error[E0308]: mismatched types
  --> src/main.rs:2:44
   |
2  |     let handlers = vec![returns_closure(), returns_initialized_closure(123)];
   |                                            ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ expected opaque type, found a different opaque type
...
9  | fn returns_closure() -> impl Fn(i32) -> i32 {
   |                         ------------------- the expected opaque type
...
13 | fn returns_initialized_closure(init: i32) -> impl Fn(i32) -> i32 {
   |                                              ------------------- the found opaque type
   |
   = note: expected opaque type `impl Fn(i32) -> i32` (opaque type at <src/main.rs:9:25>)
              found opaque type `impl Fn(i32) -> i32` (opaque type at <src/main.rs:13:46>)
   = note: distinct uses of `impl Trait` result in different opaque types
```

错误信息告诉我们每当返回一个 `impl Trait` Rust 会创建一个独特的不透明类型（opaque type），这是一个无法看清 Rust 为我们构建了什么细节的类型。所以即使这些函数都返回了实现了相同 trait（ `Fn(i32) -> i32`）的闭包，Rust 为我们生成的不透明类型也是不同的。这类似于 Rust 如何为不同的异步代码块生成不同的具体类型，即使它们有着相同的输出类型，如第十七章 "使用任意数量的 futures" 所示。我们已经多次看到这个问题的解决方案：我们可以使用 trait 对象，如示例所示。

```rust
fn returns_closure() -> Box<dyn Fn(i32) -> i32> {
    Box::new(|x| x + 1)
}

fn returns_initialized_closure(init: i32) -> Box<dyn Fn(i32) -> i32> {
    Box::new(move |x| x + init)
}
```

这段代码正好可以编译。关于 trait 对象的更多内容，请回顾第十八章的 "顾及不同类型值的 trait 对象" 部分。

## 函数指针的高级用法

### 函数指针与 C FFI

函数指针在与 C 代码交互时特别有用，因为 C 语言广泛使用函数指针作为回调机制：

```rust
// 定义一个 C 风格的回调函数类型
type CCallback = unsafe extern "C" fn(i32);

// 模拟一个接受回调的 C 函数
unsafe extern "C" fn register_callback(cb: CCallback) {
    // 在实际应用中，这里会存储回调以供后续使用
    cb(42);
}

// Rust 函数作为回调
unsafe extern "C" fn my_callback(value: i32) {
    println!("Callback received: {}", value);
}

fn main() {
    unsafe {
        register_callback(my_callback);
    }
}
```

### 函数指针集合

可以将函数指针存储在数据结构中，例如 vector 或 hashmap：

```rust
fn add(a: i32, b: i32) -> i32 {
    a + b
}

fn multiply(a: i32, b: i32) -> i32 {
    a * b
}

fn main() {
    let operations: Vec<fn(i32, i32) -> i32> = vec![add, multiply];
    
    for op in operations {
        println!("5 op 3 = {}", op(5, 3));
    }
}
```

### 函数指针与动态分发

函数指针可以用于实现简单的动态分发，而不需要 trait 对象的开销：

```rust
fn apply_operation(x: i32, y: i32, op: fn(i32, i32) -> i32) -> i32 {
    op(x, y)
}

fn main() {
    let result1 = apply_operation(5, 3, add);
    let result2 = apply_operation(5, 3, multiply);
    
    println!("5 + 3 = {}", result1);
    println!("5 * 3 = {}", result2);
}
```

## 闭包的高级用法

### 闭包捕获模式

闭包可以通过三种方式捕获环境中的变量：

1. **不可变借用**：默认方式，闭包不可变地借用环境中的变量
2. **可变借用**：使用 `mut` 关键字，闭包可变地借用环境中的变量
3. **获取所有权**：使用 `move` 关键字，闭包获取环境中变量的所有权

```rust
fn main() {
    let x = 5;
    
    // 不可变借用
    let closure1 = || println!("x: {}", x);
    
    // 可变借用
    let mut y = 10;
    let mut closure2 = || {
        y += 1;
        println!("y: {}", y);
    };
    
    // 获取所有权
    let closure3 = move || println!("x moved: {}", x);
    
    closure1();
    closure2();
    closure3();
    
    // x 仍然可用，因为 closure1 只是借用
    println!("x is still accessible: {}", x);
    
    // y 仍然可用，因为 closure2 只是借用
    println!("y is still accessible: {}", y);
}
```

### 闭包作为结构体字段

可以将闭包存储在结构体中，这需要使用泛型和 trait bound：

```rust
struct App<F> {
    callback: F,
}

impl<F> App<F>
where
    F: Fn(),
{
    fn new(callback: F) -> Self {
        App { callback }
    }
    
    fn run(&self) {
        println!("App is running...");
        (self.callback)();
    }
}

fn main() {
    let app = App::new(|| {
        println!("Callback executed!");
    });
    
    app.run();
}
```

### 递归闭包

创建递归闭包需要一些技巧，因为闭包类型在定义时还不完整：

```rust
fn main() {
    // 使用 Box 来实现递归闭包
    let mut factorial: Box<dyn Fn(u32) -> u32> = Box::new(|n| {
        if n <= 1 {
            1
        } else {
            // 这里需要重新定义 factorial，因为闭包不能直接引用自己
            n * factorial(n - 1)
        }
    });
    
    // 修复递归引用
    let original_factorial = factorial;
    factorial = Box::new(move |n| {
        if n <= 1 {
            1
        } else {
            n * original_factorial(n - 1)
        }
    });
    
    println!("5! = {}", factorial(5));
}
```

## 性能考虑

### 函数指针 vs 闭包

- 函数指针在编译时已知，可以被内联优化
- 闭包类型在编译时也是已知的，同样可以被内联
- trait 对象（如 `Box<dyn Fn()>`）涉及动态分发，有轻微的性能开销

### 闭包捕获的影响

- 不可变借用：零开销
- 可变借用：零开销，但会影响借用检查
- 获取所有权：可能涉及内存分配和复制

### 示例：性能比较

```rust
use std::time::Instant;

fn direct_function(x: i32) -> i32 {
    x * 2
}

fn main() {
    let numbers: Vec<i32> = (1..=1_000_000).collect();
    
    // 直接函数调用
    let start = Instant::now();
    let result1: Vec<i32> = numbers.iter().map(|&x| direct_function(x)).collect();
    let duration1 = start.elapsed();
    
    // 内联闭包
    let start = Instant::now();
    let result2: Vec<i32> = numbers.iter().map(|&x| x * 2).collect();
    let duration2 = start.elapsed();
    
    // 函数指针
    let start = Instant::now();
    let result3: Vec<i32> = numbers.iter().map(direct_function).collect();
    let duration3 = start.elapsed();
    
    println!("Direct function: {:?}", duration1);
    println!("Inline closure: {:?}", duration2);
    println!("Function pointer: {:?}", duration3);
    
    assert_eq!(result1, result2);
    assert_eq!(result2, result3);
}
```

## 最佳实践

1. **优先使用闭包**：闭包通常比函数指针更灵活，可以捕获环境
2. **考虑函数指针**：当不需要捕获环境且需要与 C 代码交互时
3. **使用 trait 对象**：当需要存储不同类型的闭包时
4. **注意性能影响**：理解不同选择的性能含义
5. **保持简单**：复杂的闭包可能难以理解和维护

函数和闭包是 Rust 中强大的抽象工具，理解它们的高级特性将帮助你编写更加灵活和高效的代码。