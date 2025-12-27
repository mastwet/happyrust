# 使用结构体组织相关联的数据

结构体（struct）是一种自定义数据类型，允许你包装和命名多个相关的值，从而形成一个有意义的组合。如果你熟悉一门面向对象语言，你会发现一个 struct 就像对象的数据属性。

## 结构体的定义和实例化

结构体和元组类似，它们都包含多个相关的值，每一部分可以是不同类型。但不同于元组，结构体需要命名各部分数据以便能清楚表明其值的意义。

定义结构体需要使用 `struct` 关键字并为整个结构体提供一个名字。例如：

```rust
struct User {
    active: bool,
    username: String,
    email: String,
    sign_in_count: u64,
}
```

创建结构体实例：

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

## 访问和修改字段

使用点号来获取结构体中的特定值：

```rust
println!("用户邮箱: {}", user1.email);
```

如果结构体的实例是可变的，可以使用点号并为对应的字段赋值：

```rust
let mut user1 = User {
    active: true,
    username: String::from("someusername123"),
    email: String::from("someone@example.com"),
    sign_in_count: 1,
};

user1.email = String::from("anotheremail@example.com");
```

注意：整个实例必须是可变的；Rust 并不允许只将某个字段标记为可变。

## 字段初始化简写语法

当函数参数名与结构体字段名相同时，可以使用字段初始化简写语法：

```rust
fn build_user(email: String, username: String) -> User {
    User {
        active: true,
        username,  // 与字段名相同，简写
        email,     // 与字段名相同，简写
        sign_in_count: 1,
    }
}
```

## 结构体更新语法

使用旧实例的大部分值但改变其部分值来创建一个新的结构体实例：

```rust
let user2 = User {
    email: String::from("another@example.com"),
    ..user1  // 使用 user1 的其余字段
};
```

`..user1` 必须放在最后，指定其余的字段应从 user1 的相应字段中获取其值。

## 元组结构体

元组结构体有着结构体名称提供的含义，但没有具体的字段名，只有字段的类型：

```rust
struct Color(i32, i32, i32);
struct Point(i32, i32, i32);

fn main() {
    let black = Color(0, 0, 0);
    let origin = Point(0, 0, 0);
}
```

## 类单元结构体

没有任何字段的结构体被称为类单元结构体，类似于 `()` 单元类型：

```rust
struct AlwaysEqual;

fn main() {
    let subject = AlwaysEqual;
}
```

类单元结构体常常在你想要在某个类型上实现 trait 但不需要在类型中存储数据的时候发挥作用。

## 结构体数据的所有权

在结构体中可以使用拥有所有权的类型（如 `String`）或引用类型（如 `&str`）。如果使用引用，需要指定生命周期：

```rust
struct User<'a> {
    active: bool,
    username: &'a str,  // 需要生命周期参数
    email: &'a str,     // 需要生命周期参数
    sign_in_count: u64,
}
```

## 打印结构体

使用 `#[derive(Debug)]` 可以让结构体支持调试打印：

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

    println!("rect1 is {:?}", rect1);  // 调试格式
    println!("rect1 is {:#?}", rect1); // 美化的调试格式
}
```

`dbg!` 宏也是调试的有用工具：

```rust
let scale = 2;
let rect1 = Rectangle {
    width: dbg!(30 * scale),  // 打印表达式的值
    height: 50,
};

dbg!(&rect1);  // 打印结构体
```

## 方法语法

方法与函数类似，但它们在结构体的上下文中被定义，并且第一个参数总是 `self`，代表调用该方法的结构体实例。

### 定义方法

```rust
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

    println!("矩形的面积是{}平方像素。", rect1.area());
}
```

### 带有更多参数的方法

```rust
impl Rectangle {
    fn can_hold(&self, other: &Rectangle) -> bool {
        self.width > other.width && self.height > other.height
    }
}

fn main() {
    let rect1 = Rectangle { width: 30, height: 50 };
    let rect2 = Rectangle { width: 10, height: 40 };
    
    println!("rect1能容纳rect2吗？ {}", rect1.can_hold(&rect2));
}
```

### 关联函数

所有在 `impl` 块中定义的函数都被称为关联函数。不以 `self` 为第一参数的关联函数不是方法，常用于构造函数：

```rust
impl Rectangle {
    fn square(size: u32) -> Self {
        Self {
            width: size,
            height: size,
        }
    }
}

fn main() {
    let sq = Rectangle::square(3);  // 使用 :: 语法调用关联函数
}
```

### 多个 impl 块

每个结构体都允许拥有多个 `impl` 块：

```rust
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

## 总结

结构体让你可以创建出在你的领域中有意义的自定义类型。通过结构体，我们可以将相关联的数据片段联系起来并命名它们，这样可以使得代码更加清晰。在 `impl` 块中，你可以定义与你的类型相关联的函数，而方法是一种相关联的函数，让你指定结构体的实例所具有的行为。

但结构体并不是创建自定义类型的唯一方法：让我们转向 Rust 的枚举功能，为你的工具箱再添一个工具。