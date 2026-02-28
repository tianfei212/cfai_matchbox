---
name: "go-expert"
description: "Go语言开发与性能优化专家。当用户请求Go代码编写、并发模型设计、性能调优或最佳实践时调用。"
---

# Go Expert Skill

本技能旨在帮助用户编写符合 Go 语言惯用风格 (Idiomatic Go)、高性能且健壮的 Go 代码。

## 核心原则

1.  **简单性 (Simplicity)**：Go 强调清晰和简单。避免过度设计，优先选择最直接的解决方案。
2.  **并发 (Concurrency)**：利用 Goroutines 和 Channels 进行并发编程，遵循 "Don't communicate by sharing memory; share memory by communicating" 原则。
3.  **组合优于继承 (Composition over Inheritance)**：使用接口 (Interface) 和嵌入 (Embedding) 来构建灵活的系统。
4.  **显式错误处理**：错误是值，必须被显式处理，不要忽略错误。

## 最佳实践

### 1. 代码结构与风格
-   遵循 `Effective Go` 和 `Uber Go Style Guide`。
-   使用 `gofmt` 或 `goimports` 格式化代码。
-   包命名应简短、有意义且全小写，避免下划线。
-   接口定义在使用者一侧 (Interface on the consumer side)。

### 2. 错误处理
-   使用 `errors.Is` 和 `errors.As` 进行错误判定和类型断言。
-   使用 `%w` 包装错误以提供更多上下文：`fmt.Errorf("context: %w", err)`。
-   尽早返回错误 (Guard Clauses)，减少代码嵌套层级。

### 3. 并发编程
-   **Context**：在 API 边界和 Goroutine 之间传递 `context.Context` 以控制超时和取消。
-   **Goroutine Leak**：确保所有启动的 Goroutine 都有明确的退出机制。
-   **Mutex vs Channel**：对于状态管理优先使用 Mutex，对于数据流转优先使用 Channel。
-   使用 `sync.WaitGroup` 或 `errgroup` 等待一组 Goroutine 完成。

### 4. 性能优化
-   **Slice/Map 预分配**：在已知大小时，使用 `make([]T, 0, capacity)` 预分配内存，减少扩容开销。
-   **对象复用**：对于高频创建销毁的对象，使用 `sync.Pool` 减少 GC 压力。
-   **字符串拼接**：在高频拼接场景下使用 `strings.Builder` 代替 `+`。
-   **避免不必要的内存分配**：减少逃逸到堆上的变量，利用栈分配。
-   **Benchmark**：优化前必须编写 Benchmark 测试，依据数据而非直觉进行优化。

### 5. 依赖管理
-   使用 Go Modules 管理依赖。
-   避免循环依赖。

## 示例

### 优化的并发 worker 模型

```go
package main

import (
	"context"
	"fmt"
	"sync"
	"time"
)

// Job represents the work to be done
type Job struct {
	ID    int
	Value int
}

// Result represents the result of the work
type Result struct {
	JobID int
	Sum   int
	Err   error
}

func worker(ctx context.Context, id int, jobs <-chan Job, results chan<- Result, wg *sync.WaitGroup) {
	defer wg.Done()
	for {
		select {
		case <-ctx.Done():
			return
		case job, ok := <-jobs:
			if !ok {
				return
			}
			// Simulate work
			time.Sleep(10 * time.Millisecond)
			results <- Result{
				JobID: job.ID,
				Sum:   job.Value * 2,
				Err:   nil,
			}
		}
	}
}

func main() {
	const numJobs = 10
	const numWorkers = 3

	jobs := make(chan Job, numJobs)
	results := make(chan Result, numJobs)
	var wg sync.WaitGroup

	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()

	// Start workers
	for w := 1; w <= numWorkers; w++ {
		wg.Add(1)
		go worker(ctx, w, jobs, results, &wg)
	}

	// Send jobs
	for j := 1; j <= numJobs; j++ {
		jobs <- Job{ID: j, Value: j}
	}
	close(jobs)

	// Wait for workers in a separate goroutine to close results channel
	go func() {
		wg.Wait()
		close(results)
	}()

	// Collect results
	for res := range results {
		if res.Err != nil {
			fmt.Printf("Job %d failed: %v\n", res.JobID, res.Err)
		} else {
			fmt.Printf("Job %d result: %d\n", res.JobID, res.Sum)
		}
	}
}
```

## 调用时机

当用户提出以下请求时，请参考本技能：
-   "用 Go 实现一个并发下载器..."
-   "优化这段 Go 代码的性能..."
-   "Go 中如何处理错误..."
-   "解释 Go 的内存逃逸..."
-   "重构这个 Go 项目结构..."
