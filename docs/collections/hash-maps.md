# 哈希映射（HashMap）

哈希映射（HashMap）是 Rust 中存储键值对的重要集合类型。它允许你使用键来快速查找对应的值，提供了高效的插入、删除和查找操作。

## 什么是哈希映射

哈希映射是一种基于哈希表的数据结构，具有以下特点：

- 存储键值对（key-value pairs）
- 键必须是唯一的
- 基于哈希函数实现快速查找
- 平均情况下提供 O(1) 的查找、插入和删除时间复杂度

## 创建哈希映射

### 使用 `HashMap::new()` 创建空映射

```rust
use std::collections::HashMap;

fn main() {
    let mut scores = HashMap::new();
    scores.insert(String::from("Blue"), 10);
    scores.insert(String::from("Yellow"), 50);
    println!("{:?}", scores);
}
```

### 使用 `HashMap::with_capacity()` 预分配容量

```rust
use std::collections::HashMap;

fn main() {
    let mut scores: HashMap<String, i32> = HashMap::with_capacity(10);
    scores.insert(String::from("Blue"), 10);
    scores.insert(String::from("Yellow"), 50);
    println!("容量: {}", scores.capacity());
}
```

### 从向量创建哈希映射

```rust
use std::collections::HashMap;

fn main() {
    let teams = vec![String::from("Blue"), String::from("Yellow")];
    let initial_scores = vec![10, 50];
    
    let scores: HashMap<_, _> = teams.into_iter().zip(initial_scores.into_iter()).collect();
    println!("{:?}", scores);
}
```

### 使用 `HashMap::from()` 创建

```rust
use std::collections::HashMap;

fn main() {
    let scores = HashMap::from([
        (String::from("Blue"), 10),
        (String::from("Yellow"), 50),
    ]);
    println!("{:?}", scores);
}
```

## 访问和修改值

### 获取值

```rust
use std::collections::HashMap;

fn main() {
    let mut scores = HashMap::new();
    scores.insert(String::from("Blue"), 10);
    scores.insert(String::from("Yellow"), 50);
    
    // 使用 get 方法
    let blue_score = scores.get(&String::from("Blue"));
    match blue_score {
        Some(score) => println!("Blue 队得分: {}", score),
        None => println!("没有找到 Blue 队"),
    }
    
    // 直接索引访问
    let blue_score = scores[&String::from("Blue")];
    println!("Blue 队得分: {}", blue_score);
}
```

### 插入和更新值

```rust
use std::collections::HashMap;

fn main() {
    let mut scores = HashMap::new();
    
    // 插入新值
    scores.insert(String::from("Blue"), 10);
    
    // 更新现有值
    scores.insert(String::from("Blue"), 25);
    
    // 使用 entry API
    scores.entry(String::from("Yellow")).or_insert(50);
    scores.entry(String::from("Blue")).or_insert(30);  // 不会覆盖
    
    println!("{:?}", scores);
}
```

### 条件更新

```rust
use std::collections::HashMap;

fn main() {
    let mut scores = HashMap::new();
    scores.insert(String::from("Blue"), 10);
    
    // 只有键不存在时才插入
    scores.entry(String::from("Yellow")).or_insert(50);
    
    // 基于现有值更新
    scores.entry(String::from("Blue")).or_insert(0).and_modify(|e| *e += 5);
    
    println!("{:?}", scores);
}
```

## 删除元素

### 使用 `remove` 方法

```rust
use std::collections::HashMap;

fn main() {
    let mut scores = HashMap::new();
    scores.insert(String::from("Blue"), 10);
    scores.insert(String::from("Yellow"), 50);
    
    let removed = scores.remove(&String::from("Blue"));
    println!("删除的值: {:?}", removed);
    println!("剩余映射: {:?}", scores);
}
```

### 使用 `remove_entry` 方法

```rust
use std::collections::HashMap;

fn main() {
    let mut scores = HashMap::new();
    scores.insert(String::from("Blue"), 10);
    scores.insert(String::from("Yellow"), 50);
    
    let removed = scores.remove_entry(&String::from("Blue"));
    println!("删除的键值对: {:?}", removed);
    println!("剩余映射: {:?}", scores);
}
```

## 遍历哈希映射

### 遍历键值对

```rust
use std::collections::HashMap;

fn main() {
    let mut scores = HashMap::new();
    scores.insert(String::from("Blue"), 10);
    scores.insert(String::from("Yellow"), 50);
    
    for (key, value) in &scores {
        println!("{}: {}", key, value);
    }
}
```

### 只遍历键

```rust
use std::collections::HashMap;

fn main() {
    let mut scores = HashMap::new();
    scores.insert(String::from("Blue"), 10);
    scores.insert(String::from("Yellow"), 50);
    
    for key in scores.keys() {
        println!("键: {}", key);
    }
}
```

### 只遍历值

```rust
use std::collections::HashMap;

fn main() {
    let mut scores = HashMap::new();
    scores.insert(String::from("Blue"), 10);
    scores.insert(String::from("Yellow"), 50);
    
    for value in scores.values() {
        println!("值: {}", value);
    }
}
```

### 可变遍历

```rust
use std::collections::HashMap;

fn main() {
    let mut scores = HashMap::new();
    scores.insert(String::from("Blue"), 10);
    scores.insert(String::from("Yellow"), 50);
    
    for (_, value) in scores.iter_mut() {
        *value += 5;
    }
    
    println!("{:?}", scores);
}
```

## Entry API

Entry API 提供了更灵活的键值对操作方式。

### `or_insert` 方法

```rust
use std::collections::HashMap;

fn main() {
    let mut scores = HashMap::new();
    
    // 如果键不存在，插入默认值
    let score = scores.entry(String::from("Blue")).or_insert(10);
    println!("Blue 队得分: {}", score);
    
    // 再次调用不会覆盖
    let score = scores.entry(String::from("Blue")).or_insert(20);
    println!("Blue 队得分: {}", score);
}
```

### `or_insert_with` 方法

```rust
use std::collections::HashMap;

fn main() {
    let mut scores = HashMap::new();
    
    // 使用闭包计算默认值
    let score = scores
        .entry(String::from("Blue"))
        .or_insert_with(|| {
            println!("计算默认值...");
            10
        });
    
    println!("Blue 队得分: {}", score);
}
```

### `and_modify` 方法

```rust
use std::collections::HashMap;

fn main() {
    let mut scores = HashMap::new();
    scores.insert(String::from("Blue"), 10);
    
    // 只有键存在时才修改
    scores
        .entry(String::from("Blue"))
        .and_modify(|e| *e += 5)
        .or_insert(0);
    
    scores
        .entry(String::from("Yellow"))
        .and_modify(|e| *e += 5)
        .or_insert(0);
    
    println!("{:?}", scores);
}
```

### `occupied` 和 `vacant` 方法

```rust
use std::collections::hash_map::Entry;
use std::collections::HashMap;

fn main() {
    let mut scores = HashMap::new();
    scores.insert(String::from("Blue"), 10);
    
    match scores.entry(String::from("Blue")) {
        Entry::Occupied(mut entry) => {
            println!("Blue 已存在，值为: {}", entry.get());
            entry.insert(20);
        }
        Entry::Vacant(entry) => {
            entry.insert(10);
        }
    }
    
    match scores.entry(String::from("Yellow")) {
        Entry::Occupied(entry) => {
            println!("Yellow 已存在");
        }
        Entry::Vacant(entry) => {
            println!("Yellow 不存在，插入默认值");
            entry.insert(50);
        }
    }
    
    println!("{:?}", scores);
}
```

## 哈希映射的常用方法

### 检查是否包含键

```rust
use std::collections::HashMap;

fn main() {
    let mut scores = HashMap::new();
    scores.insert(String::from("Blue"), 10);
    
    println!("包含 Blue: {}", scores.contains_key(&String::from("Blue")));
    println!("包含 Yellow: {}", scores.contains_key(&String::from("Yellow")));
}
```

### 获取长度和容量

```rust
use std::collections::HashMap;

fn main() {
    let mut scores = HashMap::new();
    scores.insert(String::from("Blue"), 10);
    scores.insert(String::from("Yellow"), 50);
    
    println!("长度: {}", scores.len());
    println!("容量: {}", scores.capacity());
    println!("是否为空: {}", scores.is_empty());
}
```

### 保留和删除元素

```rust
use std::collections::HashMap;

fn main() {
    let mut scores = HashMap::new();
    scores.insert(String::from("Blue"), 10);
    scores.insert(String::from("Yellow"), 50);
    scores.insert(String::from("Red"), 30);
    
    // 保留满足条件的元素
    scores.retain(|_, &mut score| score >= 30);
    println!("{:?}", scores);
    
    // 清空映射
    scores.clear();
    println!("清空后长度: {}", scores.len());
}
```

## 自定义键类型

### 实现必要的 trait

```rust
use std::collections::HashMap;

#[derive(Debug, PartialEq, Eq, Hash)]
struct Person {
    name: String,
    age: u32,
}

fn main() {
    let mut contacts = HashMap::new();
    
    let person1 = Person {
        name: String::from("Alice"),
        age: 30,
    };
    
    let person2 = Person {
        name: String::from("Bob"),
        age: 25,
    };
    
    contacts.insert(person1, String::from("123-456-7890"));
    contacts.insert(person2, String::from("987-654-3210"));
    
    for (person, phone) in &contacts {
        println!("{} ({}): {}", person.name, person.age, phone);
    }
}
```

### 使用元组作为键

```rust
use std::collections::HashMap;

fn main() {
    let mut locations = HashMap::new();
    
    // 使用 (x, y) 坐标作为键
    locations.insert((0, 0), "原点");
    locations.insert((1, 2), "点 (1, 2)");
    locations.insert((-3, 4), "点 (-3, 4)");
    
    let coord = (1, 2);
    if let Some(description) = locations.get(&coord) {
        println!("坐标 {:?} 的描述: {}", coord, description);
    }
}
```

## 性能考虑

### 预分配容量

```rust
use std::collections::HashMap;

fn main() {
    // 知道大概需要多少元素时预分配容量
    let mut map: HashMap<String, i32> = HashMap::with_capacity(1000);
    
    for i in 0..1000 {
        map.insert(i.to_string(), i);
    }
    
    println!("容量: {}", map.capacity());
}
```

### 选择合适的哈希函数

```rust
use std::collections::HashMap;
use std::hash::{BuildHasherDefault, Hasher};

#[derive(Default)]
struct SimpleHasher(u64);

impl Hasher for SimpleHasher {
    fn write(&mut self, bytes: &[u8]) {
        // 简单的哈希实现
        for &byte in bytes {
            self.0 = self.0.wrapping_mul(31).wrapping_add(byte as u64);
        }
    }
    
    fn finish(&self) -> u64 {
        self.0
    }
}

fn main() {
    let mut map: HashMap<String, i32, BuildHasherDefault<SimpleHasher>> = 
        HashMap::with_hasher(BuildHasherDefault::default());
    
    map.insert(String::from("key"), 42);
    println!("{:?}", map);
}
```

## 常见用例

### 计数器

```rust
use std::collections::HashMap;

fn main() {
    let text = "hello world hello rust";
    let mut word_counts = HashMap::new();
    
    for word in text.split_whitespace() {
        let count = word_counts.entry(word.to_string()).or_insert(0);
        *count += 1;
    }
    
    println!("{:?}", word_counts);
}
```

### 缓存

```rust
use std::collections::HashMap;

struct Memoizer {
    cache: HashMap<u32, u64>,
}

impl Memoizer {
    fn new() -> Self {
        Memoizer {
            cache: HashMap::new(),
        }
    }
    
    fn fibonacci(&mut self, n: u32) -> u64 {
        if let Some(&result) = self.cache.get(&n) {
            return result;
        }
        
        let result = match n {
            0 => 0,
            1 => 1,
            _ => self.fibonacci(n - 1) + self.fibonacci(n - 2),
        };
        
        self.cache.insert(n, result);
        result
    }
}

fn main() {
    let mut memoizer = Memoizer::new();
    println!("fib(10) = {}", memoizer.fibonacci(10));
    println!("fib(20) = {}", memoizer.fibonacci(20));
}
```

### 分组

```rust
use std::collections::HashMap;

fn main() {
    let words = vec![
        "apple", "banana", "apricot", "blueberry", "avocado", "blackberry"
    ];
    
    let mut grouped: HashMap<char, Vec<&str>> = HashMap::new();
    
    for &word in &words {
        let first_char = word.chars().next().unwrap();
        grouped.entry(first_char).or_insert(Vec::new()).push(word);
    }
    
    for (char, words) in &grouped {
        println!("以 '{}' 开头的单词: {:?}", char, words);
    }
}
```

## 常见错误和解决方案

### 借用检查错误

```rust
use std::collections::HashMap;

fn main() {
    let mut scores = HashMap::new();
    scores.insert(String::from("Blue"), 10);
    
    // 错误：同时有可变和不可变引用
    // let score = scores.get(&String::from("Blue"));
    // scores.insert(String::from("Blue"), 20);
    
    // 正确：先获取值，再修改
    let score = scores[&String::from("Blue")];
    scores.insert(String::from("Blue"), score + 5);
    
    println!("{:?}", scores);
}
```

### 键的所有权问题

```rust
use std::collections::HashMap;

fn main() {
    let mut scores = HashMap::new();
    
    let key = String::from("Blue");
    scores.insert(key.clone(), 10);  // 使用 clone 避免所有权移动
    
    println!("键仍然可用: {}", key);
    println!("映射: {:?}", scores);
}
```

## 最佳实践

1. **预分配容量**：当知道大概需要多少元素时
2. **使用 Entry API**：更高效地处理插入和更新
3. **选择合适的键类型**：确保实现了 `Eq` 和 `Hash`
4. **避免频繁的插入删除**：可能导致哈希表重新哈希
5. **考虑使用 `BTreeMap`**：需要有序存储时

哈希映射是 Rust 中非常强大的数据结构，掌握它的使用对于编写高效的 Rust 代码至关重要。