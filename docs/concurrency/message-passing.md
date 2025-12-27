# 消息传递（Message Passing）

消息传递是一种并发编程模型，其中线程或进程通过发送消息进行通信，而不是通过共享内存。Rust 通过通道（channels）提供了强大的消息传递机制。

## 消息传递概述

### "不要通过共享内存来通信，而要通过通信来共享内存"

这是 Go 语言的一句名言，同样适用于 Rust。消息传递的优势包括：

1. **避免数据竞争**：没有共享的可变状态
2. **更清晰的并发模型**：消息流更容易理解
3. **更好的封装性**：每个组件有自己的状态
4. **更容易调试**：消息历史可以追踪

## Rust 中的通道

Rust 标准库提供了多种通道类型：

1. **`std::sync::mpsc`**：多生产者单消费者通道
2. **`crossbeam`**：更强大的通道实现
3. **`tokio::sync`**：异步通道

### mpsc 通道

`mpsc` 代表 "multiple producer, single consumer"（多生产者单消费者）。

## 基本通道使用

### 创建通道

```rust
use std::sync::mpsc;
use std::thread;

fn main() {
    // 创建通道，返回发送者（tx）和接收者（rx）
    let (tx, rx) = mpsc::channel();
    
    thread::spawn(move || {
        let val = String::from("Hello");
        tx.send(val).unwrap();
        println!("已发送消息");
    });
    
    let received = rx.recv().unwrap();
    println!("收到: {}", received);
}
```

### 发送多个消息

```rust
use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    
    thread::spawn(move || {
        let vals = vec![
            String::from("hi"),
            String::from("from"),
            String::from("the"),
            String::from("thread"),
        ];
        
        for val in vals {
            tx.send(val).unwrap();
            thread::sleep(std::time::Duration::from_millis(100));
        }
    });
    
    for received in rx {
        println!("收到: {}", received);
    }
}
```

### 多生产者

```rust
use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    
    // 创建多个发送者
    for i in 0..3 {
        let tx_clone = tx.clone();  // 克隆发送者
        thread::spawn(move || {
            tx_clone.send(i).unwrap();
        });
    }
    
    // 关闭主发送者
    drop(tx);
    
    // 接收所有消息
    for received in rx {
        println!("收到: {}", received);
    }
}
```

## 通道类型

### 同步通道（Sync Channel）

```rust
use std::sync::mpsc::sync_channel;
use std::thread;

fn main() {
    // 创建同步通道，缓冲区大小为 0
    let (tx, rx) = sync_channel(0);
    
    thread::spawn(move || {
        println!("准备发送...");
        tx.send(1).unwrap();
        println!("消息已发送");
    });
    
    thread::sleep(std::time::Duration::from_millis(1000));
    println!("准备接收...");
    let received = rx.recv().unwrap();
    println!("收到: {}", received);
}
```

### 有界通道

```rust
use std::sync::mpsc::sync_channel;
use std::thread;

fn main() {
    // 创建缓冲区大小为 2 的同步通道
    let (tx, rx) = sync_channel(2);
    
    // 可以发送 2 个消息而不阻塞
    tx.send(1).unwrap();
    tx.send(2).unwrap();
    println!("发送了 2 个消息");
    
    // 第三个消息会阻塞，直到有接收者
    let handle = thread::spawn(move || {
        tx.send(3).unwrap();
        println!("发送了第 3 个消息");
    });
    
    thread::sleep(std::time::Duration::from_millis(1000));
    println!("接收第一个消息: {}", rx.recv().unwrap());
    
    handle.join().unwrap();
    
    // 接收剩余消息
    while let Ok(msg) = rx.recv() {
        println!("收到: {}", msg);
    }
}
```

## 高级通道操作

### 尝试发送和接收

```rust
use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    
    // 尝试发送（不阻塞）
    match tx.try_send(42) {
        Ok(_) => println!("发送成功"),
        Err(mpsc::TrySendError::Full(_)) => println!("通道已满"),
        Err(mpsc::TrySendError::Disconnected(_)) => println!("接收者已断开"),
    }
    
    // 尝试接收（不阻塞）
    match rx.try_recv() {
        Ok(msg) => println!("收到: {}", msg),
        Err(mpsc::TryRecvError::Empty) => println!("通道为空"),
        Err(mpsc::TryRecvError::Disconnected) => println!("发送者已断开"),
    }
}
```

### 超时操作

```rust
use std::sync::mpsc;
use std::thread;
use std::time::Duration;

fn main() {
    let (tx, rx) = mpsc::channel();
    
    thread::spawn(move || {
        thread::sleep(Duration::from_millis(2000));
        tx.send(42).unwrap();
    });
    
    // 设置超时
    match rx.recv_timeout(Duration::from_millis(1000)) {
        Ok(msg) => println!("收到: {}", msg),
        Err(mpsc::RecvTimeoutError::Timeout) => println!("接收超时"),
        Err(mpsc::RecvTimeoutError::Disconnected) => println!("发送者已断开"),
    }
    
    // 再次尝试
    match rx.recv_timeout(Duration::from_millis(3000)) {
        Ok(msg) => println!("收到: {}", msg),
        Err(_) => println!("接收失败"),
    }
}
```

### 迭代器模式

```rust
use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    
    thread::spawn(move || {
        for i in 0..5 {
            tx.send(i).unwrap();
        }
    });
    
    // 使用迭代器
    for msg in rx.iter() {
        println!("收到: {}", msg);
    }
    
    // 或者使用 into_iter()
    let (tx, rx) = mpsc::channel();
    thread::spawn(move || {
        for i in 0..5 {
            tx.send(i).unwrap();
        }
    });
    
    for msg in rx.into_iter() {
        println!("收到: {}", msg);
    }
}
```

## 复杂数据类型

### 发送结构体

```rust
use std::sync::mpsc;
use std::thread;

#[derive(Debug)]
struct Message {
    id: u32,
    content: String,
}

fn main() {
    let (tx, rx) = mpsc::channel();
    
    thread::spawn(move || {
        let msg = Message {
            id: 1,
            content: String::from("Hello from thread"),
        };
        tx.send(msg).unwrap();
    });
    
    let received = rx.recv().unwrap();
    println!("收到消息: {:?}", received);
}
```

### 发送枚举

```rust
use std::sync::mpsc;
use std::thread;

#[derive(Debug)]
enum Message {
    Text(String),
    Number(i32),
    Quit,
}

fn main() {
    let (tx, rx) = mpsc::channel();
    
    thread::spawn(move || {
        tx.send(Message::Text(String::from("Hello"))).unwrap();
        tx.send(Message::Number(42)).unwrap();
        tx.send(Message::Quit).unwrap();
    });
    
    for msg in rx {
        match msg {
            Message::Text(text) => println!("文本: {}", text),
            Message::Number(num) => println!("数字: {}", num),
            Message::Quit => {
                println!("收到退出消息");
                break;
            }
        }
    }
}
```

## 错误处理

### 处理断开连接

```rust
use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    
    thread::spawn(move || {
        tx.send(42).unwrap();
        // tx 在这里被丢弃，连接断开
    });
    
    // 第一次接收成功
    match rx.recv() {
        Ok(msg) => println!("收到: {}", msg),
        Err(e) => println!("接收错误: {}", e),
    }
    
    // 第二次接收失败，因为连接已断开
    match rx.recv() {
        Ok(msg) => println!("收到: {}", msg),
        Err(e) => println!("接收错误: {}", e),
    }
}
```

### 检查连接状态

```rust
use std::sync::mpsc;

fn main() {
    let (tx, rx) = mpsc::channel();
    
    // 检查发送者是否还连接
    println!("发送者连接: {}", !tx.is_disconnected());
    
    drop(tx);  // 断开连接
    
    // 检查接收者是否还有消息
    println!("接收者有消息: {}", rx.try_recv().is_ok());
}
```

## 性能考虑

### 批量发送

```rust
use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    
    thread::spawn(move || {
        // 批量发送比单个发送更高效
        let messages: Vec<i32> = (0..1000).collect();
        tx.send(messages).unwrap();
    });
    
    let received = rx.recv().unwrap();
    println!("收到 {} 个消息", received.len());
}
```

### 零拷贝优化

```rust
use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    
    thread::spawn(move || {
        let data = String::from("Hello, world!");
        // 使用 into_iter 避免不必要的复制
        for ch in data.into_bytes() {
            tx.send(ch).unwrap();
        }
    });
    
    let mut received_bytes = Vec::new();
    for byte in rx {
        received_bytes.push(byte);
    }
    
    let received = String::from_utf8(received_bytes).unwrap();
    println!("收到: {}", received);
}
```

## 使用第三方库

### Crossbeam 通道

```rust
use crossbeam_channel as channel;
use std::thread;

fn main() {
    let (tx, rx) = channel::unbounded();
    
    thread::spawn(move || {
        for i in 0..5 {
            tx.send(i).unwrap();
        }
    });
    
    // Crossbeam 提供了更多的选择方法
    select! {
        recv(rx) -> msg => println!("收到: {:?}", msg),
        default(std::time::Duration::from_millis(1000)) => {
            println!("超时");
        }
    }
}
```

### 选择多个通道

```rust
use crossbeam_channel as channel;
use std::thread;

fn main() {
    let (tx1, rx1) = channel::unbounded();
    let (tx2, rx2) = channel::unbounded();
    
    thread::spawn(move || {
        thread::sleep(std::time::Duration::from_millis(100));
        tx1.send("来自通道 1").unwrap();
    });
    
    thread::spawn(move || {
        thread::sleep(std::time::Duration::from_millis(200));
        tx2.send("来自通道 2").unwrap();
    });
    
    // 使用 select! 监听多个通道
    for _ in 0..2 {
        select! {
            recv(rx1) -> msg => println!("收到 1: {:?}", msg),
            recv(rx2) -> msg => println!("收到 2: {:?}", msg),
        }
    }
}
```

## 实际应用示例

### 工作队列

```rust
use std::sync::mpsc;
use std::thread;

type Job = Box<dyn FnOnce() + Send + 'static>;

fn main() {
    let (tx, rx) = mpsc::channel::<Job>();
    
    // 创建工作线程
    let worker = thread::spawn(move || {
        while let Ok(job) = rx.recv() {
            job();
        }
    });
    
    // 发送任务
    for i in 0..5 {
        let tx_clone = tx.clone();
        thread::spawn(move || {
            tx_clone.send(Box::new(move || {
                println!("执行任务 {}", i);
            })).unwrap();
        });
    }
    
    // 关闭主发送者
    drop(tx);
    
    worker.join().unwrap();
}
```

### 生产者-消费者模式

```rust
use std::sync::mpsc;
use std::thread;
use std::time::Duration;

fn main() {
    let (tx, rx) = mpsc::channel();
    
    // 生产者
    thread::spawn(move || {
        for i in 0..10 {
            tx.send(i).unwrap();
            println!("生产: {}", i);
            thread::sleep(Duration::from_millis(100));
        }
    });
    
    // 消费者
    thread::spawn(move || {
        while let Ok(item) = rx.recv() {
            println!("消费: {}", item);
            thread::sleep(Duration::from_millis(150));
        }
    });
    
    thread::sleep(Duration::from_secs(2));
}
```

### 扇出模式

```rust
use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    
    // 创建多个工作线程
    let mut workers = Vec::new();
    for _ in 0..3 {
        let rx_clone = rx.clone();
        let worker = thread::spawn(move || {
            while let Ok(item) = rx_clone.recv() {
                println!("线程 {:?} 处理: {}", thread::current().id(), item);
            }
        });
        workers.push(worker);
    }
    
    // 关闭主接收者
    drop(rx);
    
    // 发送任务
    for i in 0..10 {
        tx.send(i).unwrap();
    }
    
    // 关闭发送者
    drop(tx);
    
    // 等待所有工作线程完成
    for worker in workers {
        worker.join().unwrap();
    }
}
```

## 最佳实践

1. **选择合适的通道类型**：根据需求选择同步或异步通道
2. **处理断开连接**：总是检查 `recv()` 的返回值
3. **避免死锁**：确保发送者和接收者都能继续执行
4. **批量操作**：对于大量数据，考虑批量发送
5. **使用第三方库**：对于复杂场景，考虑使用 crossbeam
6. **错误处理**：妥善处理各种错误情况

消息传递是 Rust 中实现安全并发的重要机制，通过合理使用通道，可以构建出高效、可靠的并发程序。