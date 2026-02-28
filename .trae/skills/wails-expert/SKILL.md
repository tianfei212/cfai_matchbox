---
name: "wails-expert"
description: "Wails (Go + React) 开发与集成专家。当用户请求开发桌面应用、Go 后端与 React 前端通信、或解决 Wails 构建问题时调用。"
---

# Wails Expert Skill

本技能旨在帮助用户构建高性能、跨平台的 Wails 桌面应用，专注于 Go 后端与 React 前端的无缝集成。

## 核心架构

1.  **Go 后端**：负责核心业务逻辑、系统交互、文件系统操作等。
2.  **React 前端**：负责用户界面、状态展示和交互。
3.  **Wails 运行时**：提供 IPC (进程间通信) 桥梁，连接 Go 和 JavaScript。

## 开发关键点

### 1. 绑定 (Bindings) - Go to JS
-   **定义**：在 Go 中定义结构体并导出方法 (首字母大写)。
-   **绑定**：在 `wails.Run` 配置的 `Bind` 字段中注册该结构体实例。
-   **调用**：Wails 会自动生成 TypeScript 定义 (`wailsjs/go/...`)，前端直接导入并调用 Promise 方法。

### 2. 事件 (Events) - 双向通信
-   **Go 发送**：`runtime.EventsEmit(ctx, "eventName", data)`
-   **JS 监听**：`EventsOn("eventName", callback)`
-   **JS 发送**：`EventsEmit("eventName", data)`
-   **Go 监听**：`runtime.EventsOn(ctx, "eventName", callback)`

### 3. 生命周期
-   **OnStartup**：应用启动时调用，通常用于保存 `context.Context`，这是调用 runtime 方法的关键。
-   **OnDomReady**：前端加载完成时调用。
-   **OnShutdown**：应用关闭前调用，用于清理资源。

## 最佳实践

### 1. 类型安全
-   利用 Wails 自动生成的 TS 类型 (`wailsjs/go/models.ts`)，确保前后端数据结构一致。
-   在 Go 中修改结构体后，运行 `wails dev` 或 `wails generate` 更新前端类型。

### 2. 状态管理
-   **后端主导**：对于核心业务数据，后端作为 Source of Truth，通过事件推送更新给前端。
-   **前端缓存**：React 使用 Context 或 Store (如 Zustand) 缓存数据，减少频繁的 IPC 调用。

### 3. 错误处理
-   Go 方法返回 `error` 类型，在前端 Promise 的 `catch` 中捕获。
-   定义统一的错误结构体，方便前端展示友好的错误信息。

### 4. 资源加载
-   静态资源放在 `frontend/dist` (构建后) 或 `frontend/public`。
-   使用 `wails.Run` 中的 `Assets` 配置嵌入静态文件系统 (`embed.FS`)。

## 示例代码

### Go 后端 (App.go)

```go
package main

import (
	"context"
	"fmt"
	"github.com/wailsapp/wails/v2/pkg/runtime"
)

type App struct {
	ctx context.Context
}

func NewApp() *App {
	return &App{}
}

func (a *App) startup(ctx context.Context) {
	a.ctx = ctx
}

// Greet returns a greeting for the given name
func (a *App) Greet(name string) string {
	return fmt.Sprintf("Hello %s, It's show time!", name)
}

// TriggerEvent sends an event to frontend
func (a *App) TriggerEvent() {
	runtime.EventsEmit(a.ctx, "server-time", "timestamp-here")
}
```

### React 前端调用

```tsx
import { useState, useEffect } from 'react';
import { Greet } from '../wailsjs/go/main/App';
import { EventsOn } from '../wailsjs/runtime/runtime';

function App() {
    const [result, setResult] = useState("");

    const updateResult = (e: any) => {
        // Call Go method
        Greet("Wails").then(setResult).catch(console.error);
    };

    useEffect(() => {
        // Listen to Go events
        const unsubscribe = EventsOn("server-time", (time) => {
            console.log("Server time:", time);
        });
        return () => unsubscribe(); // Cleanup
    }, []);

    return (
        <div id="App">
            <button onClick={updateResult}>Greet</button>
            <p>{result}</p>
        </div>
    );
}
export default App;
```

## 调用时机

当用户提出以下请求时，请参考本技能：
-   "Wails 前端如何调用 Go 方法..."
-   "Go 如何向 React 推送数据..."
-   "Wails 项目结构怎么设计..."
-   "解决 Wails 跨域或资源加载问题..."
-   "生成 Wails 的 TypeScript 类型..."
