# 外部函数接口（FFI）

FFI（Foreign Function Interface）允许 Rust 代码与其他语言编写的代码进行交互。这是 Rust 与现有 C 库、操作系统 API 或其他编程语言集成的重要机制。

## 什么是 FFI

FFI 是一种机制，允许一种编程语言调用另一种语言编写的函数。在 Rust 中，FFI 主要用于：

1. 调用 C 语言库
2. 与操作系统 API 交互
3. 实现跨语言组件通信
4. 性能关键部分的优化

## 基本语法

Rust 使用 `extern` 关键字来声明外部函数：

```rust
extern "C" {
    // 声明外部 C 函数
    fn printf(format: *const u8, ...) -> i32;
}

fn main() {
    let msg = b"Hello, World!\n";
    unsafe {
        printf(msg.as_ptr());
    }
}
```

## 调用 C 标准库函数

```rust
use std::ffi::CString;

extern "C" {
    fn puts(s: *const i8) -> i32;
}

fn main() {
    let message = CString::new("Hello from C!").unwrap();
    unsafe {
        puts(message.as_ptr());
    }
}
```

## 从 C 接收回调

```rust
use std::os::raw::c_int;

// 定义回调函数类型
type CallbackFn = unsafe extern "C" fn(c_int);

extern "C" {
    fn register_callback(cb: CallbackFn);
    fn trigger_callbacks(value: c_int);
}

unsafe extern "C" fn my_callback(value: c_int) {
    println!("Callback received: {}", value);
}

fn main() {
    unsafe {
        register_callback(my_callback);
        trigger_callbacks(42);
    }
}
```

## 创建可被 C 调用的函数

```rust
use std::os::raw::{c_char, c_int};

#[no_mangle]
pub extern "C" fn add_numbers(a: c_int, b: c_int) -> c_int {
    a + b
}

#[no_mangle]
pub extern "C" fn greet(name: *const c_char) {
    if name.is_null() {
        return;
    }
    
    unsafe {
        let c_str = std::ffi::CStr::from_ptr(name);
        let name_str = c_str.to_str().unwrap_or("Unknown");
        println!("Hello, {}!", name_str);
    }
}
```

## 字符串处理

Rust 和 C 的字符串表示不同，需要小心处理：

```rust
use std::ffi::{CStr, CString};
use std::os::raw::c_char;

// Rust 字符串转 C 字符串
fn rust_to_c_string(s: &str) -> *mut c_char {
    CString::new(s).unwrap().into_raw()
}

// C 字符串转 Rust 字符串
unsafe fn c_to_rust_string(s: *const c_char) -> String {
    if s.is_null() {
        return String::new();
    }
    
    CStr::from_ptr(s).to_string_lossy().into_owned()
}

// 记得释放 C 字符串
unsafe fn free_c_string(s: *mut c_char) {
    if !s.is_null() {
        let _ = CString::from_raw(s);
    }
}

#[no_mangle]
pub extern "C" fn process_string(input: *const c_char) -> *mut c_char {
    let rust_string = unsafe { c_to_rust_string(input) };
    let processed = format!("Processed: {}", rust_string);
    rust_to_c_string(&processed)
}
```

## 结构体和枚举

```rust
use std::os::raw::c_int;

#[repr(C)]
struct Point {
    x: c_int,
    y: c_int,
}

#[repr(C)]
enum Status {
    Success = 0,
    Error = 1,
    Warning = 2,
}

#[no_mangle]
pub extern "C" fn create_point(x: c_int, y: c_int) -> Point {
    Point { x, y }
}

#[no_mangle]
pub extern "C" fn get_distance(p1: Point, p2: Point) -> f64 {
    let dx = (p1.x - p2.x) as f64;
    let dy = (p1.y - p2.y) as f64;
    (dx * dx + dy * dy).sqrt()
}
```

## 数组和指针

```rust
use std::os::raw::c_int;

#[no_mangle]
pub extern "C" fn sum_array(arr: *const c_int, len: usize) -> c_int {
    if arr.is_null() {
        return 0;
    }
    
    unsafe {
        let slice = std::slice::from_raw_parts(arr, len);
        slice.iter().sum()
    }
}

#[no_mangle]
pub extern "C" fn create_array(size: usize) -> *mut c_int {
    let mut vec: Vec<c_int> = (0..size as c_int).collect();
    vec.as_mut_ptr()
}

// 注意：这个函数需要调用者负责释放内存
#[no_mangle]
pub extern "C" fn free_array(ptr: *mut c_int, size: usize) {
    if !ptr.is_null() {
        unsafe {
            let _ = Vec::from_raw_parts(ptr, size, size);
        }
    }
}
```

## 使用 bindgen

`bindgen` 工具可以自动生成 C 头文件的 Rust 绑定：

```bash
# 安装 bindgen
cargo install bindgen

# 生成绑定
bindgen header.h -o bindings.rs
```

生成的绑定示例：

```rust
// 自动生成的绑定代码
#[repr(C)]
#[derive(Debug, Copy, Clone)]
pub struct SomeStruct {
    pub field1: ::std::os::raw::c_int,
    pub field2: ::std::os::raw::c_float,
}

extern "C" {
    pub fn some_function(arg1: *mut SomeStruct) -> ::std::os::raw::c_int;
}
```

## 错误处理

```rust
use std::os::raw::c_int;

#[repr(C)]
pub enum CResult {
    Success = 0,
    NullPointer = -1,
    InvalidInput = -2,
    OutOfMemory = -3,
}

#[no_mangle]
pub extern "C" fn safe_divide(a: f64, b: f64, result: *mut f64) -> CResult {
    if result.is_null() {
        return CResult::NullPointer;
    }
    
    if b == 0.0 {
        return CResult::InvalidInput;
    }
    
    unsafe {
        *result = a / b;
    }
    
    CResult::Success
}
```

## 异步和回调

```rust
use std::os::raw::c_void;
use std::sync::mpsc;

type AsyncCallback = unsafe extern "C" fn(*mut c_void, c_int);

extern "C" {
    fn async_operation(callback: AsyncCallback, user_data: *mut c_void);
}

fn main() {
    let (tx, rx) = mpsc::channel();
    
    unsafe extern "C" fn callback(user_data: *mut c_void, result: c_int) {
        let tx = &*(user_data as *const mpsc::Sender<c_int>);
        tx.send(result).unwrap();
    }
    
    unsafe {
        let user_data = &tx as *const _ as *mut c_void;
        async_operation(callback, user_data);
    }
    
    let result = rx.recv().unwrap();
    println!("Async result: {}", result);
}
```

## 最佳实践

1. **使用 `#[no_mangle]`**：防止 Rust 编译器修改函数名
2. **指定调用约定**：使用 `extern "C"` 确保 C 兼容性
3. **内存管理**：明确谁负责分配和释放内存
4. **错误处理**：提供清晰的错误码和文档
5. **线程安全**：考虑多线程环境下的安全性
6. **文档化**：为 FFI 函数提供清晰的文档

## 安全考虑

1. **验证指针**：检查空指针和有效性
2. **边界检查**：验证数组长度和索引
3. **生命周期**：确保引用的有效性
4. **异常处理**：Rust panic 不能跨越 FFI 边界

## 构建配置

在 `Cargo.toml` 中配置库类型：

```toml
[lib]
name = "my_ffi_lib"
crate-type = ["cdylib"]  # 或 "staticlib"
```

FFI 是连接 Rust 与其他编程语言的桥梁，正确使用它可以让你充分利用 Rust 的安全性和性能，同时与现有生态系统无缝集成。