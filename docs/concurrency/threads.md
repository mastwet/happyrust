# 线程（Threads）

线程是现代编程中实现并发的基本方式之一。Rust 提供了对多线程编程的强大支持，同时通过所有权系统确保线程安全。

## 什么是线程

线程是操作系统能够进行运算调度的最小单位。一个进程可以包含多个线程，它们共享进程的内存空间，但每个线程有自己的栈和程序计数器。

### 线程的优势

1. **并行执行**：在多核处理器上真正并行执行
2. **响应性**：一个线程阻塞不会影响其他线程
3. **资源共享**：线程间共享内存，通信成本低
4. **简单模型**：相对其他并发模型更容易理解

## 创建线程

### 使用 `std::thread::spawn`

```rust
use std::thread;
use std::time::Duration;

fn main() {
    thread::spawn(|| {
        for i in 1..=5 {
            println!("子线程: {}", i);
            thread::sleep(Duration::from_millis(100));
        }
    });
    
    for i in 1..=5 {
        println!("主线程: {}", i);
        thread::sleep(Duration::from_millis(50));
    }
}
```

### 使用 `move` 闭包

```rust
use std::thread;

fn main() {
    let v = vec![1, 2, 3];
    
    let handle = thread::spawn(move || {
        println!("向量: {:?}", v);
    });
    
    handle.join().unwrap();
}
```

## 等待线程完成

### 使用 `JoinHandle`

```rust
use std::thread;

fn main() {
    let handle = thread::spawn(|| {
        "Hello from child thread!"
    });
    
    // 等待子线程完成并获取结果
    let result = handle.join().unwrap();
    println!("{}", result);
}
```

### 处理 Join 错误

```rust
use std::thread;

fn main() {
    let handle = thread::spawn(|| {
        panic!("Something went wrong!");
    });
    
    match handle.join() {
        Ok(result) => println!("线程成功完成: {:?}", result),
        Err(e) => println!("线程 panic: {:?}", e),
    }
}
```

## 线程间通信

### 使用通道（Channels）

```rust
use std::thread;
use std::sync::mpsc;

fn main() {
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

### 多生产者单消费者

```rust
use std::thread;
use std::sync::mpsc;

fn main() {
    let (tx, rx) = mpsc::channel();
    
    // 创建多个发送者
    for i in 0..3 {
        let tx_clone = tx.clone();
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

## 共享状态

### 使用 `Arc` 和 `Mutex`

```rust
use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let counter = Arc::new(Mutex::new(0));
    let mut handles = vec![];
    
    for _ in 0..10 {
        let counter_clone = Arc::clone(&counter);
        let handle = thread::spawn(move || {
            let mut num = counter_clone.lock().unwrap();
            *num += 1;
        });
        handles.push(handle);
    }
    
    for handle in handles {
        handle.join().unwrap();
    }
    
    println!("结果: {}", *counter.lock().unwrap());
}
```

### 使用 `RwLock`

```rust
use std::sync::{Arc, RwLock};
use std::thread;

fn main() {
    let data = Arc::new(RwLock::new(0));
    let mut handles = vec![];
    
    // 创建多个读取线程
    for _ in 0..5 {
        let data_clone = Arc::clone(&data);
        let handle = thread::spawn(move || {
            let reader = data_clone.read().unwrap();
            println!("读取值: {}", *reader);
        });
        handles.push(handle);
    }
    
    // 创建一个写入线程
    let data_clone = Arc::clone(&data);
    let handle = thread::spawn(move || {
        let mut writer = data_clone.write().unwrap();
        *writer = 42;
        println!("写入值: 42");
    });
    handles.push(handle);
    
    for handle in handles {
        handle.join().unwrap();
    }
}
```

## 线程局部存储

### 使用 `thread_local!` 宏

```rust
use std::cell::RefCell;
use std::thread;

thread_local! {
    static THREAD_COUNTER: RefCell<i32> = RefCell::new(0);
}

fn increment_counter() {
    THREAD_COUNTER.with(|counter| {
        *counter.borrow_mut() += 1;
        println!("计数器值: {}", *counter.borrow());
    });
}

fn main() {
    increment_counter();
    
    let handle = thread::spawn(|| {
        increment_counter();
        increment_counter();
    });
    
    handle.join().unwrap();
    
    increment_counter();
}
```

## 线程命名

```rust
use std::thread;

fn main() {
    let handle = thread::Builder::new()
        .name("worker_thread".to_string())
        .spawn(|| {
            println!("线程名称: {:?}", thread::current().name());
        })
        .unwrap();
    
    handle.join().unwrap();
}
```

## 线程栈大小

```rust
use std::thread;

fn main() {
    let handle = thread::Builder::new()
        .stack_size(4 * 1024 * 1024) // 4MB 栈大小
        .spawn(|| {
            println!("自定义栈大小的线程");
        })
        .unwrap();
    
    handle.join().unwrap();
}
```

## 线程优先级

虽然 Rust 标准库不直接提供线程优先级控制，但可以通过平台特定的 API 实现：

```rust
#[cfg(target_os = "linux")]
use libc::{pthread_t, sched_setscheduler, sched_param, SCHED_FIFO};

#[cfg(target_os = "linux")]
fn set_thread_priority(handle: thread::JoinHandle<()>, priority: i32) {
    use std::os::unix::thread::JoinHandleExt;
    
    let pthread_id = handle.as_pthread_t();
    let mut param: sched_param = unsafe { std::mem::zeroed() };
    param.sched_priority = priority;
    
    unsafe {
        sched_setscheduler(pthread_id, SCHED_FIFO, &param);
    }
}

fn main() {
    let handle = thread::spawn(|| {
        println!("工作线程");
    });
    
    #[cfg(target_os = "linux")]
    set_thread_priority(handle, 10);
    
    handle.join().unwrap();
}
```

## 线程池

### 简单的线程池实现

```rust
use std::sync::{Arc, Mutex};
use std::thread;
use std::collections::VecDeque;

type Job = Box<dyn FnOnce() + Send + 'static>;

struct ThreadPool {
    workers: Vec<thread::JoinHandle<()>>,
    jobs: Arc<Mutex<VecDeque<Job>>>,
}

impl ThreadPool {
    fn new(size: usize) -> ThreadPool {
        let jobs = Arc::new(Mutex::new(VecDeque::new()));
        let mut workers = Vec::with_capacity(size);
        
        for _ in 0..size {
            let jobs_clone = Arc::clone(&jobs);
            workers.push(thread::spawn(move || {
                loop {
                    let job = jobs_clone.lock().unwrap().pop_front();
                    match job {
                        Some(job) => job(),
                        None => break,
                    }
                }
            }));
        }
        
        ThreadPool { workers, jobs }
    }
    
    fn execute<F>(&self, f: F)
    where
        F: FnOnce() + Send + 'static,
    {
        let job = Box::new(f);
        self.jobs.lock().unwrap().push_back(job);
    }
}

impl Drop for ThreadPool {
    fn drop(&mut self) {
        for worker in &mut self.workers {
            worker.join().unwrap();
        }
    }
}

fn main() {
    let pool = ThreadPool::new(4);
    
    for i in 0..8 {
        pool.execute(move || {
            println!("任务 {} 由线程 {:?} 执行", i, thread::current().id());
        });
    }
}
```

## 原子操作

### 使用原子类型

```rust
use std::sync::atomic::{AtomicUsize, Ordering};
use std::thread;

fn main() {
    let counter = AtomicUsize::new(0);
    let mut handles = vec![];
    
    for _ in 0..10 {
        let counter_clone = &counter;
        let handle = thread::spawn(move || {
            for _ in 0..1000 {
                counter_clone.fetch_add(1, Ordering::Relaxed);
            }
        });
        handles.push(handle);
    }
    
    for handle in handles {
        handle.join().unwrap();
    }
    
    println!("计数器值: {}", counter.load(Ordering::Relaxed));
}
```

### 内存排序

```rust
use std::sync::atomic::{AtomicBool, Ordering};
use std::thread;

fn main() {
    static READY: AtomicBool = AtomicBool::new(false);
    static DATA: AtomicUsize = AtomicUsize::new(0);
    
    thread::spawn(|| {
        DATA.store(42, Ordering::Release);
        READY.store(true, Ordering::Release);
    });
    
    while !READY.load(Ordering::Acquire) {
        thread::yield_now();
    }
    
    println!("数据值: {}", DATA.load(Ordering::Relaxed));
}
```

## 线程安全的数据结构

### 无锁队列

```rust
use std::sync::atomic::{AtomicPtr, Ordering};
use std::ptr;

struct Node<T> {
    data: T,
    next: AtomicPtr<Node<T>>,
}

struct LockFreeQueue<T> {
    head: AtomicPtr<Node<T>>,
    tail: AtomicPtr<Node<T>>,
}

impl<T> LockFreeQueue<T> {
    fn new() -> Self {
        let dummy = Box::into_raw(Box::new(Node {
            data: unsafe { std::mem::zeroed() },
            next: AtomicPtr::new(ptr::null_mut()),
        }));
        
        LockFreeQueue {
            head: AtomicPtr::new(dummy),
            tail: AtomicPtr::new(dummy),
        }
    }
    
    fn push(&self, data: T) {
        let new_node = Box::into_raw(Box::new(Node {
            data,
            next: AtomicPtr::new(ptr::null_mut()),
        }));
        
        let prev_tail = self.tail.swap(new_node, Ordering::AcqRel);
        unsafe {
            (*prev_tail).next.store(new_node, Ordering::Release);
        }
    }
    
    fn pop(&self) -> Option<T> {
        loop {
            let head = self.head.load(Ordering::Acquire);
            let next = unsafe { (*head).next.load(Ordering::Acquire) };
            
            if next.is_null() {
                return None;
            }
            
            if self.head.compare_exchange_weak(
                head,
                next,
                Ordering::AcqRel,
                Ordering::Acquire,
            ).is_ok() {
                unsafe {
                    let data = ptr::read(&(*next).data);
                    Box::from_raw(head);
                    return Some(data);
                }
            }
        }
    }
}

impl<T> Drop for LockFreeQueue<T> {
    fn drop(&mut self) {
        while let Some(_) = self.pop() {}
        let dummy = self.head.load(Ordering::Acquire);
        unsafe { Box::from_raw(dummy); }
    }
}
```

## 常见问题和解决方案

### 死锁

```rust
use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let mutex1 = Arc::new(Mutex::new(0));
    let mutex2 = Arc::new(Mutex::new(0));
    
    let mutex1_clone = Arc::clone(&mutex1);
    let mutex2_clone = Arc::clone(&mutex2);
    
    let handle1 = thread::spawn(move || {
        let _lock1 = mutex1_clone.lock().unwrap();
        thread::sleep(std::time::Duration::from_millis(100));
        let _lock2 = mutex2_clone.lock().unwrap();
        println!("线程 1 完成");
    });
    
    let mutex1_clone = Arc::clone(&mutex1);
    let mutex2_clone = Arc::clone(&mutex2);
    
    let handle2 = thread::spawn(move || {
        let _lock2 = mutex2_clone.lock().unwrap();
        thread::sleep(std::time::Duration::from_millis(100));
        let _lock1 = mutex1_clone.lock().unwrap();
        println!("线程 2 完成");
    });
    
    handle1.join().unwrap();
    handle2.join().unwrap();
}
```

### 竞态条件

```rust
use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let counter = Arc::new(Mutex::new(0));
    let mut handles = vec![];
    
    for _ in 0..10 {
        let counter_clone = Arc::clone(&counter);
        let handle = thread::spawn(move || {
            // 错误：在锁外读取值
            // let value = *counter_clone.lock().unwrap();
            // let new_value = value + 1;
            // *counter_clone.lock().unwrap() = new_value;
            
            // 正确：在锁内完成所有操作
            let mut value = counter_clone.lock().unwrap();
            *value += 1;
        });
        handles.push(handle);
    }
    
    for handle in handles {
        handle.join().unwrap();
    }
    
    println!("最终值: {}", *counter.lock().unwrap());
}
```

## 最佳实践

1. **优先使用通道**：避免共享状态
2. **最小化锁的范围**：尽快释放锁
3. **避免死锁**：按固定顺序获取锁
4. **使用原子操作**：对于简单计数器
5. **考虑线程池**：避免频繁创建销毁线程
6. **处理 panic**：确保线程 panic 不会影响程序

线程编程是 Rust 中一个强大但复杂的特性，正确使用可以充分利用多核处理器的性能，同时保持代码的安全性和可靠性。