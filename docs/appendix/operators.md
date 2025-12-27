# Rust 运算符

Rust 提供了丰富的运算符，用于执行各种操作，包括算术运算、逻辑运算、比较运算等。本节将详细介绍 Rust 中的所有运算符及其用法。

## 运算符分类

Rust 运算符可以分为以下几类：

1. **算术运算符**
2. **比较运算符**
3. **逻辑运算符**
4. **位运算符**
5. **赋值运算符**
6. **类型转换运算符**
7. **其他运算符**

## 算术运算符

### 基本算术运算符

| 运算符 | 名称 | 示例 | 说明 |
|--------|------|------|------|
| `+` | 加法 | `a + b` | 两个数相加 |
| `-` | 减法 | `a - b` | 两个数相减 |
| `*` | 乘法 | `a * b` | 两个数相乘 |
| `/` | 除法 | `a / b` | 两个数相除 |
| `%` | 取余 | `a % b` | 取除法的余数 |

```rust
fn main() {
    let a = 10;
    let b = 3;
    
    println!("{} + {} = {}", a, b, a + b);  // 13
    println!("{} - {} = {}", a, b, a - b);  // 7
    println!("{} * {} = {}", a, b, a * b);  // 30
    println!("{} / {} = {}", a, b, a / b);  // 3
    println!("{} % {} = {}", a, b, a % b);  // 1
    
    // 浮点数除法
    let a = 10.0;
    let b = 3.0;
    println!("{} / {} = {}", a, b, a / b);  // 3.3333333333333335
}
```

### 一元运算符

| 运算符 | 名称 | 示例 | 说明 |
|--------|------|------|------|
| `-` | 取负 | `-a` | 取数的负值 |
| `*` | 解引用 | `*ptr` | 解引用指针 |
| `!` | 逻辑非 | `!bool` | 布尔值取反 |
| `&` | 取引用 | `&var` | 获取变量的引用 |
| `&mut` | 取可变引用 | `&mut var` | 获取变量的可变引用 |

```rust
fn main() {
    let x = 5;
    println!("-x = {}", -x);  // -5
    
    let y = true;
    println!("!y = {}", !y);  // false
    
    let z = &x;
    println!("*z = {}", *z);  // 5
    
    let mut w = 10;
    let w_ref = &mut w;
    *w_ref = 20;
    println!("w = {}", w);    // 20
}
```

## 比较运算符

| 运算符 | 名称 | 示例 | 说明 |
|--------|------|------|------|
| `==` | 等于 | `a == b` | 检查两个值是否相等 |
| `!=` | 不等于 | `a != b` | 检查两个值是否不相等 |
| `>` | 大于 | `a > b` | 检查 a 是否大于 b |
| `<` | 小于 | `a < b` | 检查 a 是否小于 b |
| `>=` | 大于等于 | `a >= b` | 检查 a 是否大于等于 b |
| `<=` | 小于等于 | `a <= b` | 检查 a 是否小于等于 b |

```rust
fn main() {
    let a = 10;
    let b = 5;
    
    println!("{} == {} = {}", a, b, a == b);  // false
    println!("{} != {} = {}", a, b, a != b);  // true
    println!("{} > {} = {}", a, b, a > b);    // true
    println!("{} < {} = {}", a, b, a < b);    // false
    println!("{} >= {} = {}", a, b, a >= b);  // true
    println!("{} <= {} = {}", a, b, a <= b);  // false
}
```

## 逻辑运算符

| 运算符 | 名称 | 示例 | 说明 |
|--------|------|------|------|
| `&&` | 逻辑与 | `a && b` | 两个条件都为真时结果为真 |
| `||` | 逻辑或 | `a || b` | 至少一个条件为真时结果为真 |
| `!` | 逻辑非 | `!a` | 取反布尔值 |

```rust
fn main() {
    let a = true;
    let b = false;
    
    println!("{} && {} = {}", a, b, a && b);  // false
    println!("{} || {} = {}", a, b, a || b);  // true
    println!("!{} = {}", a, !a);              // false
    
    // 短路求值
    let x = 5;
    let result = x > 10 && x / 0 > 0;  // 不会执行除零操作
    println!("Result: {}", result);    // false
}
```

## 位运算符

| 运算符 | 名称 | 示例 | 说明 |
|--------|------|------|------|
| `&` | 按位与 | `a & b` | 对每个位执行与操作 |
| `|` | 按位或 | `a | b` | 对每个位执行或操作 |
| `^` | 按位异或 | `a ^ b` | 对每个位执行异或操作 |
| `<<` | 左移 | `a << b` | 将 a 的位向左移动 b 位 |
| `>>` | 右移 | `a >> b` | 将 a 的位向右移动 b 位 |

```rust
fn main() {
    let a = 0b1010;  // 10
    let b = 0b1100;  // 12
    
    println!("a & b = {:b}", a & b);   // 0b1000 (8)
    println!("a | b = {:b}", a | b);   // 0b1110 (14)
    println!("a ^ b = {:b}", a ^ b);   // 0b0110 (6)
    println!("a << 2 = {:b}", a << 2); // 0b101000 (40)
    println!("a >> 1 = {:b}", a >> 1); // 0b0101 (5)
}
```

## 赋值运算符

| 运算符 | 名称 | 示例 | 等价于 |
|--------|------|------|--------|
| `=` | 赋值 | `a = b` | - |
| `+=` | 加法赋值 | `a += b` | `a = a + b` |
| `-=` | 减法赋值 | `a -= b` | `a = a - b` |
| `*=` | 乘法赋值 | `a *= b` | `a = a * b` |
| `/=` | 除法赋值 | `a /= b` | `a = a / b` |
| `%=` | 取余赋值 | `a %= b` | `a = a % b` |
| `&=` | 按位与赋值 | `a &= b` | `a = a & b` |
| `|=` | 按位或赋值 | `a |= b` | `a = a | b` |
| `^=` | 按位异或赋值 | `a ^= b` | `a = a ^ b` |
| `<<=` | 左移赋值 | `a <<= b` | `a = a << b` |
| `>>=` | 右移赋值 | `a >>= b` | `a = a >> b` |

```rust
fn main() {
    let mut a = 10;
    
    a += 5;  // a = 15
    println!("a = {}", a);
    
    a -= 3;  // a = 12
    println!("a = {}", a);
    
    a *= 2;  // a = 24
    println!("a = {}", a);
    
    a /= 4;  // a = 6
    println!("a = {}", a);
    
    a %= 4;  // a = 2
    println!("a = {}", a);
}
```

## 类型转换运算符

### `as` 运算符

`as` 关键字用于显式类型转换：

```rust
fn main() {
    let x: i32 = 10;
    let y: f64 = x as f64;
    println!("x = {}, y = {}", x, y);
    
    let a: f64 = 3.14159;
    let b: i32 = a as i32;
    println!("a = {}, b = {}", a, b);
    
    // 指针转换
    let array = [1, 2, 3];
    let slice = &array[..] as &[i32];
    println!("slice: {:?}", slice);
}
```

## 其他运算符

### 范围运算符

| 运算符 | 名称 | 示例 | 说明 |
|--------|------|------|------|
| `..` | 范围 | `a..b` | 从 a 到 b（不包括 b） |
| `..=` | 包含范围 | `a..=b` | 从 a 到 b（包括 b） |
| `..` | 全范围 | `..` | 从开始到结束 |
| `a..` | 从 a 开始 | `a..` | 从 a 到结束 |
| `..b` | 到 b 结束 | `..b` | 从开始到 b（不包括 b） |

```rust
fn main() {
    // 范围迭代
    for i in 0..5 {
        print!("{} ", i);  // 0 1 2 3 4
    }
    println!();
    
    for i in 0..=5 {
        print!("{} ", i);  // 0 1 2 3 4 5
    }
    println!();
    
    // 数组切片
    let array = [1, 2, 3, 4, 5];
    let slice1 = &array[1..3];   // [2, 3]
    let slice2 = &array[1..=3];  // [2, 3, 4]
    let slice3 = &array[..2];    // [1, 2]
    let slice4 = &array[2..];    // [3, 4, 5]
    
    println!("{:?}", slice1);
    println!("{:?}", slice2);
    println!("{:?}", slice3);
    println!("{:?}", slice4);
}
```

### 引用和解引用运算符

| 运算符 | 名称 | 示例 | 说明 |
|--------|------|------|------|
| `&` | 取引用 | `&x` | 获取 x 的引用 |
| `&mut` | 取可变引用 | `&mut x` | 获取 x 的可变引用 |
| `*` | 解引用 | `*ptr` | 解引用指针或引用 |

```rust
fn main() {
    let x = 5;
    let ref_x = &x;
    println!("x = {}, *ref_x = {}", x, *ref_x);
    
    let mut y = 10;
    let ref_mut_y = &mut y;
    *ref_mut_y = 20;
    println!("y = {}", y);
}
```

### 问号运算符 `?`

问号运算符用于错误处理：

```rust
use std::fs::File;

fn read_file() -> Result<(), std::io::Error> {
    let _file = File::open("test.txt")?;  // 如果失败，返回错误
    Ok(())
}
```

### 管道运算符 `|`

在闭包和模式匹配中使用：

```rust
fn main() {
    // 闭包
    let add_one = |x| x + 1;
    println!("{}", add_one(5));
    
    // 模式匹配
    let x = Some(5);
    match x {
        Some(y) => println!("Some({})", y),
        None => println!("None"),
    }
}
```

## 运算符优先级

运算符的优先级从高到低如下：

1. 路径、方法调用、字段访问
2. 一元运算符 (`-`, `*`, `!`, `&`)
3. `as` 转换
4. `*` `/` `%`
5. `+` `-`
6. `<<` `>>`
7. `&`
8. `^`
9. `|`
10. `==` `!=` `<` `>` `<=` `>=`
11. `&&`
12. `||`
13. `=` `+=` `-=` `*=` `/=` `%=` `&=` `|=` `^=` `<<=` `>>=`
14. `...` `..=`
15. `return` `break`

```rust
fn main() {
    let result = 2 + 3 * 4;      // 14 (乘法优先级高于加法)
    println!("result = {}", result);
    
    let result = (2 + 3) * 4;    // 20 (括号改变优先级)
    println!("result = {}", result);
}
```

## 重载运算符

Rust 允许通过实现标准库中的 trait 来重载运算符：

```rust
use std::ops::Add;

#[derive(Debug)]
struct Point {
    x: i32,
    y: i32,
}

impl Add for Point {
    type Output = Point;
    
    fn add(self, other: Point) -> Point {
        Point {
            x: self.x + other.x,
            y: self.y + other.y,
        }
    }
}

fn main() {
    let p1 = Point { x: 1, y: 2 };
    let p2 = Point { x: 3, y: 4 };
    let p3 = p1 + p2;
    println!("{:?}", p3);  // Point { x: 4, y: 6 }
}
```

## 注意事项

1. **整数溢出**：在 debug 模式下，整数溢出会 panic；在 release 模式下会环绕
2. **除零错误**：整数除零会导致 panic，浮点数除零结果是无穷大或 NaN
3. **精度丢失**：浮点数运算可能存在精度问题
4. **类型转换**：使用 `as` 进行类型转换时要注意可能的精度丢失

运算符是 Rust 编程的基础，熟练掌握各种运算符的用法和优先级对于编写高效、正确的 Rust 代码至关重要。