---
name: "react-expert"
description: "编写和优化React代码的专家。当用户请求React组件开发、性能调优或最佳实践时调用。"
---

# React Expert Skill

本技能旨在帮助用户编写高质量、高性能且易于维护的 React 代码。

## 核心原则

1.  **函数式组件优先**：始终优先使用函数式组件和 Hooks。
2.  **不可变性 (Immutability)**：确保 state 和 props 的更新保持不可变性。
3.  **组件单一职责**：每个组件只做一件事，保持小巧和专注。
4.  **性能优化**：合理使用 `React.memo`, `useMemo`, `useCallback` 避免不必要的渲染。

## 最佳实践

### 1. 组件结构
-   使用 TypeScript 定义 Props 类型。
-   使用解构赋值获取 props。
-   保持 JSX 简洁，逻辑复杂的渲染提取为子组件或辅助函数。

### 2. Hooks 使用
-   **useEffect**：正确管理依赖项数组，避免无限循环和过时的闭包问题。
-   **useCallback/useMemo**：仅在性能敏感或作为依赖项传递时使用，避免过度优化。
-   **Custom Hooks**：将复杂的业务逻辑提取为自定义 Hooks，提高复用性。

### 3. 状态管理
-   优先使用局部状态 (`useState`, `useReducer`)。
-   对于跨组件状态，考虑 Context API 或状态管理库 (如 Zustand, Redux Toolkit)。
-   避免不必要的全局状态。

### 4. 性能优化清单
-   [ ] 列表渲染必须使用唯一的 `key` 属性 (避免使用索引)。
-   [ ] 避免在渲染期间定义内联函数或对象 (如果作为 props 传递给 memo 组件)。
-   [ ] 使用 `React.lazy` 和 `Suspense` 进行代码分割。
-   [ ] 检查并减少不必要的重渲染。

### 5. 代码风格
-   遵循 ESLint 和 Prettier 规则。
-   变量和函数命名语义化。
-   组件文件命名使用 PascalCase (如 `UserProfile.tsx`)。

## 示例

### 优化的列表组件

```tsx
import React, { useMemo } from 'react';

interface Item {
  id: string;
  name: string;
  value: number;
}

interface ItemListProps {
  items: Item[];
  onItemClick: (id: string) => void;
}

const ItemList: React.FC<ItemListProps> = React.memo(({ items, onItemClick }) => {
  const totalValue = useMemo(() => {
    return items.reduce((acc, item) => acc + item.value, 0);
  }, [items]);

  return (
    <div>
      <h3>Total Value: {totalValue}</h3>
      <ul>
        {items.map((item) => (
          <li key={item.id} onClick={() => onItemClick(item.id)}>
            {item.name} - {item.value}
          </li>
        ))}
      </ul>
    </div>
  );
});

ItemList.displayName = 'ItemList';

export default ItemList;
```

## 调用时机

当用户提出以下请求时，请参考本技能：
-   "创建一个 React 组件..."
-   "优化这段 React 代码..."
-   "React 性能问题..."
-   "如何使用 useEffect..."
-   "重构这个类组件..."
