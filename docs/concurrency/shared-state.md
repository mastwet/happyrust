# 共享状态（Shared State）

共享状态并发是另一种常见的并发编程模型，其中多个线程访问和修改共享数据。Rust 通过所有权系统和同步原语确保共享状态访问的安全性。

## 共享状态的挑战

在多线程环境中共享状态面临的主要问题：

1. **数据竞争**：多个线程同时读写同一数据
2. **竞态条件**：执行顺序影响最终结果
3. **死锁**：线程相互等待对方释放资源
4. **饥饿**：某些线程无法获得所需资源

## Rust 的解决方案

Rust 通过以下机制解决共享状态问题：

1. **所有权系统**：编译时防止数据竞争
2. **同步原语**：运行时确保线程安全
3. **Send 和 Sync trait**：标记类型可在线程间安全传递

## Mutex 互斥锁

### 基本使用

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

### 处理锁中毒

```rust
use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let mutex = Arc::new(Mutex::new(0));
    let mutex_clone = Arc::clone(&mutex);
    
    let handle = thread::spawn(move || {
        let mut data = mutex_clone.lock().unwrap();
        *data = 1;
        panic!("线程 panic 了！");
    });
    
    // 等待线程完成
    let _ = handle.join();
    
    // 检查锁是否中毒
    match mutex.lock() {
        Ok(data) => println!("数据: {}", *data),
        Err(poisoned) => {
            println!("锁已中毒，但可以恢复数据");
            let data = poisoned.into_inner();
            println!("恢复的数据: {}", *data);
        }
    }
}
```

### 锁的作用域

```rust
use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let data = Arc::new(Mutex::new(vec![1, 2, 3]));
    let data_clone = Arc::clone(&data);
    
    thread::spawn(move || {
        // 锁的作用域尽可能小
        {
            let mut vec = data_clone.lock().unwrap();
            vec.push(4);
        } // 锁在这里释放
        
        // 其他不需要锁的操作
        println!("修改完成");
    });
    
    thread::sleep(std::time::Duration::from_millis(100));
    
    // 再次获取锁
    let vec = data.lock().unwrap();
    println!("最终数据: {:?}", *vec);
}
```

## RwLock 读写锁

### 基本使用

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
            thread::sleep(std::time::Duration::from_millis(100));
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

### 读写锁的性能优势

```rust
use std::sync::{Arc, RwLock, Mutex};
use std::thread;
use std::time::Instant;

fn main() {
    const NUM_READERS: usize = 10;
    const NUM_OPERATIONS: usize = 1000;
    
    // 使用 RwLock
    let rwlock_data = Arc::new(RwLock::new(0));
    let mut handles = vec![];
    
    let start = Instant::now();
    
    for _ in 0..NUM_READERS {
        let data_clone = Arc::clone(&rwlock_data);
        let handle = thread::spawn(move || {
            for _ in 0..NUM_OPERATIONS {
                let _reader = data_clone.read().unwrap();
            }
        });
        handles.push(handle);
    }
    
    for handle in handles {
        handle.join().unwrap();
    }
    
    let rwlock_duration = start.elapsed();
    
    // 使用 Mutex
    let mutex_data = Arc::new(Mutex::new(0));
    let mut handles = vec![];
    
    let start = Instant::now();
    
    for _ in 0..NUM_READERS {
        let data_clone = Arc::clone(&mutex_data);
        let handle = thread::spawn(move || {
            for _ in 0..NUM_OPERATIONS {
                let _reader = data_clone.lock().unwrap();
            }
        });
        handles.push(handle);
    }
    
    for handle in handles {
        handle.join().unwrap();
    }
    
    let mutex_duration = start.elapsed();
    
    println!("RwLock 时间: {:?}", rwlock_duration);
    println!("Mutex 时间: {:?}", mutex_duration);
}
```

## 原子类型

### 基本原子操作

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
    
    println!("最终计数: {}", counter.load(Ordering::Relaxed));
}
```

### 内存排序

```rust
use std::sync::atomic::{AtomicBool, AtomicUsize, Ordering};
use std::thread;

fn main() {
    static READY: AtomicBool = AtomicBool::new(false);
    static DATA: AtomicUsize = AtomicUsize::new(0);
    
    let writer = thread::spawn(|| {
        DATA.store(42, Ordering::Release);
        READY.store(true, Ordering::Release);
    });
    
    let reader = thread::spawn(|| {
        while !READY.load(Ordering::Acquire) {
            thread::yield_now();
        }
        println!("数据值: {}", DATA.load(Ordering::Acquire));
    });
    
    writer.join().unwrap();
    reader.join().unwrap();
}
```

### 比较和交换

```rust
use std::sync::atomic::{AtomicUsize, Ordering};
use std::thread;

fn main() {
    let value = AtomicUsize::new(0);
    
    // 尝试将值从 0 更新为 1
    match value.compare_exchange(
        0,  // 期望值
        1,  // 新值
        Ordering::AcqRel,  // 成功时的排序
        Ordering::Acquire, // 失败时的排序
    ) {
        Ok(old) => println!("成功更新，旧值: {}", old),
        Err(actual) => println!("更新失败，实际值: {}", actual),
    }
    
    // 再次尝试会失败
    match value.compare_exchange(0, 2, Ordering::AcqRel, Ordering::Acquire) {
        Ok(old) => println!("成功更新，旧值: {}", old),
        Err(actual) => println!("更新失败，实际值: {}", actual),
    }
}
```

## Condvar 条件变量

### 基本使用

```rust
use std::sync::{Arc, Condvar, Mutex};
use std::thread;

fn main() {
    let pair = Arc::new((Mutex::new(false), Condvar::new()));
    let pair_clone = Arc::clone(&pair);
    
    let producer = thread::spawn(move || {
        let (ref mutex, ref cvar) = *pair_clone;
        
        let mut started = mutex.lock().unwrap();
        *started = true;
        println!("生产者通知消费者");
        cvar.notify_one();
    });
    
    let consumer = thread::spawn(move || {
        let (ref mutex, ref cvar) = *pair;
        
        let mut started = mutex.lock().unwrap();
        while !*started {
            println!("消费者等待通知");
            started = cvar.wait(started).unwrap();
        }
        println!("消费者收到通知");
    });
    
    producer.join().unwrap();
    consumer.join().unwrap();
}
```

### 生产者-消费者模式

```rust
use std::sync::{Arc, Condvar, Mutex};
use std::thread;

fn main() {
    let queue = Arc::new((Mutex::new(Vec::<i32>::new()), Condvar::new()));
    
    // 生产者
    let queue_clone = Arc::clone(&queue);
    let producer = thread::spawn(move || {
        let (ref mutex, ref cvar) = *queue_clone;
        
        for i in 0..5 {
            let mut q = mutex.lock().unwrap();
            q.push(i);
            println!("生产: {}", i);
            cvar.notify_one();
            drop(q);
            thread::sleep(std::time::Duration::from_millis(100));
        }
    });
    
    // 消费者
    let queue_clone = Arc::clone(&queue);
    let consumer = thread::spawn(move || {
        let (ref mutex, ref cvar) = *queue_clone;
        
        for _ in 0..5 {
            let mut q = mutex.lock().unwrap();
            while q.is_empty() {
                q = cvar.wait(q).unwrap();
            }
            let item = q.remove(0);
            println!("消费: {}", item);
            drop(q);
        }
    });
    
    producer.join().unwrap();
    consumer.join().unwrap();
}
```

## Barrier 屏障

### 基本使用

```rust
use std::sync::{Arc, Barrier};
use std::thread;

fn main() {
    let mut handles = Vec::new();
    let barrier = Arc::new(Barrier::new(5));
    
    for i in 0..5 {
        let barrier_clone = Arc::clone(&barrier);
        let handle = thread::spawn(move || {
            println!("线程 {} 开始", i);
            thread::sleep(std::time::Duration::from_millis(i * 100));
            println!("线程 {} 到达屏障", i);
            
            // 等待所有线程到达
            barrier_clone.wait();
            
            println!("线程 {} 通过屏障", i);
        });
        handles.push(handle);
    }
    
    for handle in handles {
        handle.join().unwrap();
    }
}
```

## 自定义同步原语

### 简单的自旋锁

```rust
use std::sync::atomic::{AtomicBool, Ordering};
use std::cell::UnsafeCell;
use std::ops::{Deref, DerefMut};

struct SpinLock<T> {
    locked: AtomicBool,
    data: UnsafeCell<T>,
}

unsafe impl<T: Send> Sync for SpinLock<T> {}
unsafe impl<T: Send> Send for SpinLock<T> {}

impl<T> SpinLock<T> {
    fn new(data: T) -> Self {
        SpinLock {
            locked: AtomicBool::new(false),
            data: UnsafeCell::new(data),
        }
    }
    
    fn lock(&self) -> SpinLockGuard<T> {
        while self.locked.compare_exchange_weak(
            false,
            true,
            Ordering::Acquire,
            Ordering::Relaxed,
        ).is_err() {
            // 自旋等待
            std::hint::spin_loop();
        }
        
        SpinLockGuard { lock: self }
    }
}

struct SpinLockGuard<'a, T> {
    lock: &'a SpinLock<T>,
}

impl<'a, T> Deref for SpinLockGuard<'a, T> {
    type Target = T;
    fn deref(&self) -> &T {
        unsafe { &*self.lock.data.get() }
    }
}

impl<'a, T> DerefMut for SpinLockGuard<'a, T> {
    fn deref_mut(&mut self) -> &mut T {
        unsafe { &mut *self.lock.data.get() }
    }
}

impl<'a, T> Drop for SpinLockGuard<'a, T> {
    fn drop(&mut self) {
        self.lock.locked.store(false, Ordering::Release);
    }
}

fn main() {
    let lock = SpinLock::new(0);
    let lock_ref = &lock;
    
    {
        let mut data = lock_ref.lock();
        *data = 42;
    } // 锁在这里释放
    
    println!("数据: {}", *lock_ref.lock());
}
```

## 无锁数据结构

### 无锁栈

```rust
use std::sync::atomic::{AtomicPtr, Ordering};
use std::ptr;

struct Node<T> {
    data: T,
    next: AtomicPtr<Node<T>>,
}

struct LockFreeStack<T> {
    head: AtomicPtr<Node<T>>,
}

impl<T> LockFreeStack<T> {
    fn new() -> Self {
        LockFreeStack {
            head: AtomicPtr::new(ptr::null_mut()),
        }
    }
    
    fn push(&self, data: T) {
        let new_node = Box::into_raw(Box::new(Node {
            data,
            next: AtomicPtr::new(ptr::null_mut()),
        }));
        
        loop {
            let old_head = self.head.load(Ordering::Acquire);
            unsafe {
                (*new_node).next.store(old_head, Ordering::Relaxed);
            }
            
            if self.head.compare_exchange_weak(
                old_head,
                new_node,
                Ordering::Release,
                Ordering::Relaxed,
            ).is_ok() {
                break;
            }
        }
    }
    
    fn pop(&self) -> Option<T> {
        loop {
            let old_head = self.head.load(Ordering::Acquire);
            if old_head.is_null() {
                return None;
            }
            
            let next = unsafe { (*old_head).next.load(Ordering::Relaxed) };
            
            if self.head.compare_exchange_weak(
                old_head,
                next,
                Ordering::Release,
                Ordering::Relaxed,
            ).is_ok() {
                unsafe {
                    let data = ptr::read(&(*old_head).data);
                    Box::from_raw(old_head);
                    return Some(data);
                }
            }
        }
    }
}

impl<T> Drop for LockFreeStack<T> {
    fn drop(&mut self) {
        while let Some(_) = self.pop() {}
    }
}

fn main() {
    let stack = LockFreeStack::new();
    
    stack.push(1);
    stack.push(2);
    stack.push(3);
    
    while let Some(item) = stack.pop() {
        println!("弹出: {}", item);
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
        // 按固定顺序获取锁，避免死锁
        let _lock1 = mutex1_clone.lock().unwrap();
        thread::sleep(std::time::Duration::from_millis(100));
        let _lock2 = mutex2_clone.lock().unwrap();
        println!("线程 1 完成");
    });
    
    let mutex1_clone = Arc::clone(&mutex1);
    let mutex2_clone = Arc::clone(&mutex2);
    
    let handle2 = thread::spawn(move || {
        // 同样按相同顺序获取锁
        let _lock1 = mutex1_clone.lock().unwrap();
        thread::sleep(std::time::Duration::from_millis(100));
        let _lock2 = mutex2_clone.lock().unwrap();
        println!("线程 2 完成");
    });
    
    handle1.join().unwrap();
    handle2.join().unwrap();
}
```

### ABA 问题

```rust
use std::sync::atomic::{AtomicPtr, Ordering};
use std::ptr;

struct Node {
    value: i32,
}

fn main() {
    let node1 = Box::into_raw(Box::new(Node { value: 1 }));
    let node2 = Box::into_raw(Box::new(Node { value: 2 }));
    
    let atomic_ptr = AtomicPtr::new(node1);
    
    // 线程 A
    let handle_a = thread::spawn(move || {
        let old_ptr = atomic_ptr.load(Ordering::Acquire);
        // 假设这里有一些操作...
        atomic_ptr.compare_exchange(
            old_ptr,
            node2,
            Ordering::AcqRel,
            Ordering::Acquire,
        ).unwrap();
    });
    
    // 线程 B
    let handle_b = thread::spawn(move || {
        let old_ptr = atomic_ptr.load(Ordering::Acquire);
        // 删除旧节点
        if !old_ptr.is_null() {
            unsafe { Box::from_raw(old_ptr); }
        }
        // 创建新节点，但地址可能与旧节点相同
        let new_node = Box::into_raw(Box::new(Node { value: 3 }));
        atomic_ptr.store(new_node, Ordering::Release);
    });
    
    handle_a.join().unwrap();
    handle_b.join().unwrap();
    
    // 清理
    let ptr = atomic_ptr.load(Ordering::Acquire);
    if !ptr.is_null() {
        unsafe { Box::from_raw(ptr); }
    }
}
```

## 最佳实践

1. **优先使用消息传递**：避免共享状态的复杂性
2. **最小化锁的范围**：尽快释放锁
3. **避免嵌套锁**：按固定顺序获取多个锁
4. **使用原子操作**：对于简单计数器等场景
5. **处理锁中毒**：妥善处理 panic 导致的锁中毒
6. **考虑性能**：选择合适的同步原语

共享状态并发是 Rust 中一个强大但复杂的特性，正确使用可以构建出高效的并发程序，同时保持内存安全。