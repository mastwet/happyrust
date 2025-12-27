# 数据类型

在Rust中，每一个值都有一个特定的数据类型，这告诉Rust它被指定为何种数据，以便明确数据处理方式。Rust是静态类型（statically typed）语言，在编译时就必须知道所有变量的类型。

## 标量类型

标量（scalar）类型代表一个单独的值。Rust有四种基本的标量类型：整型、浮点型、布尔类型和字符类型。

### 整型

整型是一个没有小数部分的数字。Rust提供了多种大小的整数类型：

| 长度 | 有符号 | 无符号 |
|------|--------|--------|
| 8-bit | i8 | u8 |
| 16-bit | i16 | u16 |
| 32-bit | i32 | u32 |
| 64-bit | i64 | u64 |
| 128-bit | i128 | u128 |
| 架构相关 | isize | usize |

有符号和无符号代表数字能否为负值。有符号数以二进制补码形式存储。

可以使用多种形式编写数字字面值：

```rust
let decimal = 98_222;        // 十进制
let hex = 0xff;             // 十六进制
let octal = 0o77;           // 八进制
let binary = 0b1111_0000;   // 二进制
let byte = b'A';            // 字节（仅限于u8）
```

#### 整型溢出

当整数超出其类型范围时，会发生整型溢出（integer overflow）：

- 在debug模式编译时，Rust检查这类问题并使程序panic
- 在release模式中，Rust不会检测会导致panic的整型溢出，而是进行二进制补码wrapping操作

### 浮点型

Rust有两个原生的浮点数类型：f32和f64，默认是f64：

```rust
fn main() {
    let x = 2.0; // f64
    let y: f32 = 3.0; // f32
}
```

### 数值运算

Rust中的所有数字类型都支持基本数学运算：

```rust
fn main() {
    // 加法
    let sum = 5 + 10;
    
    // 减法
    let difference = 95.5 - 4.3;
    
    // 乘法
    let product = 4 * 30;
    
    // 除法
    let quotient = 56.7 / 32.2;
    let truncated = -5 / 3; // 结果为 -1
    
    // 取余
    let remainder = 43 % 5;
}
```

### 布尔类型

布尔类型有两个可能的值：true和false：

```rust
fn main() {
    let t = true;
    let f: bool = false; // 显式类型注解
}
```

### 字符类型

Rust的char类型是最原始的字母类型：

```rust
fn main() {
    let c = 'z';
    let z: char = 'ℤ'; // 显式类型注解
    let heart_eyed_cat = '😻';
}
```

注意使用单引号声明char字面值，char类型大小为四个字节，代表Unicode标量值。

## 复合类型

复合类型（Compound types）可以将多个值组合成一个类型。Rust有两个原生的复合类型：元组（tuple）和数组（array）。

### 元组类型

元组是一个将多个不同类型的值组合进一个复合类型的主要方式，长度固定：

```rust
fn main() {
    let tup: (i32, f64, u8) = (500, 6.4, 1);
}
```

可以使用模式匹配来解构元组：

```rust
fn main() {
    let tup = (500, 6.4, 1);
    let (x, y, z) = tup;
    println!("The value of y is: {y}");
}
```

也可以使用点号后跟索引来直接访问元组元素：

```rust
fn main() {
    let x: (i32, f64, u8) = (500, 6.4, 1);
    let five_hundred = x.0;
    let six_point_four = x.1;
    let one = x.2;
}
```

不带任何值的元组叫做单元（unit）元组，表示空值或空的返回类型，写作`()`。

### 数组类型

数组与元组不同，数组中的每个元素的类型必须相同，且长度是固定的：

```rust
fn main() {
    let a = [1, 2, 3, 4, 5];
}
```

数组在栈上分配空间，当你想要确保总是有固定数量的元素时很有用。

可以像这样编写数组的类型：

```rust
let a: [i32; 5] = [1, 2, 3, 4, 5];
```

也可以通过指定初始值加分号再加元素个数的方式来创建相同值的数组：

```rust
let a = [3; 5]; // 包含5个3的数组
```

#### 访问数组元素

可以使用索引来访问数组的元素：

```rust
fn main() {
    let a = [1, 2, 3, 4, 5];
    let first = a[0];
    let second = a[1];
}
```

#### 无效的数组元素访问

如果尝试访问数组结尾之后的元素，Rust会panic：

```rust
use std::io;

fn main() {
    let a = [1, 2, 3, 4, 5];
    println!("Please enter an array index.");
    let mut index = String::new();
    io::stdin()
        .read_line(&mut index)
        .expect("Failed to read line");
    let index: usize = index
        .trim()
        .parse()
        .expect("Index entered was not a number");
    let element = a[index];
    println!("The value of the element at index {index} is: {element}");
}
```

如果输入10，程序会panic：
```
thread 'main' panicked at src/main.rs:19:19:
index out of bounds: the len is 5 but the index is 10
```

这是Rust安全原则的例子，在运行时检查防止无效内存访问。

## 类型注解

当多种类型均有可能时，必须增加类型注解：

```rust
let guess: u32 = "42".parse().expect("Not a number!");
```

如果不添加类型注解，Rust会显示错误，说明编译器需要我们提供更多信息。

## 总结

- Rust是静态类型语言，每个值都有特定类型
- 标量类型包括整型、浮点型、布尔型和字符型
- 复合类型包括元组和数组
- 元组可以组合不同类型的值，数组只能包含相同类型的值
- Rust在运行时检查数组访问，防止越界