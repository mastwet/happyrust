# 错误处理

Rust对错误处理有一套独特的机制，它强调在编译时尽可能多地处理潜在错误，而不是依赖运行时异常。

## 本章内容

- [不可恢复的错误与 panic!](./unrecoverable-errors-with-panic.md) - 了解panic!宏和程序终止
- [可恢复的错误与 Result](./recoverable-errors-with-result.md) - 学习使用Result<T, E>处理可恢复错误
- [panic! 还是不 panic!](./to-panic-or-not-to-panic.md) - 何时使用panic，何时使用Result

## Rust的错误处理哲学

Rust将错误分为两类：

### 不可恢复错误
- 使用`panic!`宏触发
- 程序会立即停止执行
- 适用于无法继续执行的情况

### 可恢复错误
- 使用`Result<T, E>`枚举
- 让调用者决定如何处理错误
- 适用于可以恢复的错误情况

## 为什么重要？

良好的错误处理是编写可靠软件的关键。Rust的错误处理机制：
- 在编译时强制考虑错误情况
- 避免了异常处理的隐藏控制流
- 让错误处理更加明确和可预测

通过本章学习，你将能够编写更加健壮和可靠的Rust程序。