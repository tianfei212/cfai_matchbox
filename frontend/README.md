<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/007b074d-1701-4ae9-a2e2-2e668b8d43e7

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Run the app:
   `npm run dev`

### 服务端启动参数（type.json / 视频文件夹）

- `npm run dev -- --dataPath /ABS/PATH/TO/type.json`
- `npm run dev -- --videoDir /ABS/PATH/TO/video_folder`

## Use As Plugin (React)

Build library output:

`npm run build:lib`

Install from another project (example: local path):

`npm i file:../CAFAI_Matchbox/frontend`

Usage:

```tsx
import {MatchboxPage} from 'cafai-matchbox';
import 'cafai-matchbox/style.css';

export function ReviewPage() {
  return <MatchboxPage apiBaseUrl="http://localhost:4500" />;
}
```

### 插件模式的多语言（外部 JSON）

组件支持从外部 JSON 注入词典（JSON 的顶层 key 为“项目名称”，默认取 `projectCode`）。

示例结构：

```json
{
  "NEON_CITY_2077": {
    "en": {
      "header.project": "Project:",
      "header.shot": "Shot:"
    }
  }
}
```

用法（直接通过 props）：

```tsx
import {MatchboxPage} from 'cafai-matchbox';
import type i18nJson from './i18n.json';

export function ReviewPage() {
  return <MatchboxPage projectCode="NEON_CITY_2077" lang="en" i18nJson={i18nJson} />;
}
```

用法（作为“外部命令/外部系统控制”通过模块 API 推送）：

```tsx
import {MatchboxPage, setMatchboxRuntimeConfig} from 'cafai-matchbox';
import type i18nJson from './i18n.json';

setMatchboxRuntimeConfig({lang: 'en', i18nJson, i18nModuleName: 'NEON_CITY_2077'});
```

Advanced usage:

```tsx
import type {Shot, Version} from 'cafai-matchbox';
import {MatchboxPage} from 'cafai-matchbox';
import 'cafai-matchbox/style.css';

export function ReviewPage({shot}: {shot: Shot}) {
  return (
    <MatchboxPage
      initialShot={shot}
      persistVersionUpdate={async (versionId: string, updates: Partial<Version>) => {
        await fetch(`/api/version/${versionId}`, {
          method: 'PUT',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify(updates),
        });
      }}
    />
  );
}
```
