# 控制流

根据条件是否为真来决定是否执行某些代码，以及根据条件是否为真来重复运行一段代码的能力是大部分编程语言的基本组成部分。Rust代码中最常见的用来控制执行流的结构是if表达式和循环。

## if表达式

if表达式允许根据条件执行不同的代码分支：

```rust
fn main() {
    let number = 3;

    if number < 5 {
        println!("condition was true");
    } else {
        println!("condition was false");
    }
}
```

所有的if表达式都以if关键字开头，其后跟一个条件。在条件为true时希望执行的代码块位于紧跟条件之后的大括号中。也可以包含一个可选的else表达式来提供一个在条件为false时应当执行的代码块。

值得注意的是代码中的条件必须是bool值。如果条件不是bool值，Rust会抛出错误：

```rust
fn main() {
    let number = 3;

    if number { // 错误：期望bool，找到integer
        println!("number was three");
    }
}
```

不像Ruby或JavaScript这样的语言，Rust并不会尝试自动地将非布尔值转换为布尔值。必须总是显式地使用布尔值作为if的条件。

### 使用else if处理多重条件

可以将else if表达式与if和else组合来实现多重条件：

```rust
fn main() {
    let number = 6;

    if number % 4 == 0 {
        println!("number is divisible by 4");
    } else if number % 3 == 0 {
        println!("number is divisible by 3");
    } else if number % 2 == 0 {
        println!("number is divisible by 2");
    } else {
        println!("number is not divisible by 4, 3, or 2");
    }
}
```

当执行这个程序时，它按顺序检查每个if表达式并执行第一个条件为true的代码块。

### 在let语句中使用if

因为if是一个表达式，我们可以在let语句的右侧使用它：

```rust
fn main() {
    let condition = true;
    let number = if condition { 5 } else { 6 };

    println!("The value of number is: {number}");
}
```

记住，代码块的值是其最后一个表达式的值。在这个例子中，整个if表达式的值取决于哪个代码块被执行。这意味着if的每个分支的可能的返回值都必须是相同类型；如果它们的类型不匹配，则会出现一个错误。

## 使用循环重复执行

多次执行同一段代码是很常用的，Rust为此提供了多种循环（loops）。Rust有三种循环：loop、while和for。

### 使用loop重复执行代码

loop关键字告诉Rust一遍又一遍地执行一段代码直到你明确要求停止：

```rust
fn main() {
    loop {
        println!("again!");
    }
}
```

当运行这个程序时，我们会看到连续的反复打印again!，直到我们手动停止程序。幸运的是，Rust提供了一种从代码中跳出循环的方法。可以使用break关键字来告诉程序何时停止循环。

#### 从循环返回值

loop的一个用例是重试可能会失败的操作。可以在用于停止循环的break表达式后添加你希望返回的值；这个值就会作为循环的返回值返回：

```rust
fn main() {
    let mut counter = 0;

    let result = loop {
        counter += 1;

        if counter == 10 {
            break counter * 2;
        }
    };

    println!("The result is {result}");
}
```

在循环之前，我们声明了一个名为counter的变量并初始化为0。接着声明了一个名为result来存放循环的返回值。当相等时，使用break关键字返回值counter * 2。

#### 循环标签：在多个循环之间消除歧义

如果存在嵌套循环，break和continue应用于此时最内层的循环。你可以选择在一个循环上指定一个循环标签（loop label），然后将标签与break或continue一起使用：

```rust
fn main() {
    let mut count = 0;
    'counting_up: loop {
        println!("count = {count}");
        let mut remaining = 10;

        loop {
            println!("remaining = {remaining}");
            if remaining == 9 {
                break;
            }
            if count == 2 {
                break 'counting_up;
            }
            remaining -= 1;
        }

        count += 1;
    }
    println!("End count = {count}");
}
```

外层循环有一个标签counting_up，它从0数到2。没有标签的内部循环从10向下数到9。第一个没有指定标签的break将只退出内层循环。break 'counting_up;语句将退出外层循环。

### while条件循环

在程序中计算循环的条件也很常见。当条件为true，执行循环。当条件不再为true，调用break停止循环：

```rust
fn main() {
    let mut number = 3;

    while number != 0 {
        println!("{number}!");

        number -= 1;
    }

    println!("LIFTOFF!!!");
}
```

这种结构消除了很多使用loop、if、else和break时所必须的嵌套，这样更加清晰。

### 使用for遍历集合

可以使用while结构来遍历集合中的元素，比如数组。例如，下面的循环会打印数组a中的每一个元素：

```rust
fn main() {
    let a = [10, 20, 30, 40, 50];
    let mut index = 0;

    while index < 5 {
        println!("the value is: {}", a[index]);

        index += 1;
    }
}
```

但这个过程很容易出错；如果索引长度或测试条件不正确会导致程序panic。作为更简洁的替代方案，可以使用for循环来对一个集合的每个元素执行一些代码：

```rust
fn main() {
    let a = [10, 20, 30, 40, 50];

    for element in a {
        println!("the value is: {element}");
    }
}
```

当运行这段代码时，将看到与之前相同的输出。更为重要的是，我们增强了代码安全性，并消除了可能由于超出数组的结尾或遍历长度不够而导致的bug。

即使是在想要循环执行代码特定次数时，大部分Rustacean也会使用for循环。这么做的方式是使用Range，它是标准库提供的类型，用来生成从一个数字开始到另一个数字之前结束的所有数字的序列：

```rust
fn main() {
    for number in (1..4).rev() {
        println!("{number}!");
    }
    println!("LIFTOFF!!!");
}
```

## 总结

- if表达式允许根据条件执行不同的代码分支
- if也是表达式，可以用于let语句中
- loop、while和for提供不同的循环结构
- break和continue控制循环执行
- 循环标签可以控制嵌套循环
- for循环是遍历集合的最安全、最简洁的方式

控制流是编程的基础，掌握这些结构将帮助你编写出复杂而清晰的程序。