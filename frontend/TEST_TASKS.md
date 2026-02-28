# 测试任务：界面标注是否写回 type.json

## 目标

在界面中新增标注后，确认对应版本的 `annotations` 会自动写入指定的外部 `type.json` 文件。

## 前置条件

- 准备一个可写的 `type.json`（建议复制一份）：包含 `versions`，且 `versions[].id` 与界面版本一致
- 本地启动开发服务时，使用该 `type.json` 作为数据源

## 步骤

1. 启动服务并指向外部 `type.json`
   - 启动参数：
     - `npm run dev -- --dataPath /ABS/PATH/TO/type.json`

2. 打开界面并确保已加载镜头数据
   - 页面出现 A/B 两个版本画面与时间轴/侧边栏

3. 在版本 A 或 B 上新增一个标注
   - 在画面上右键，点击 “Add Annotation / 添加标注”
   - 按住 `Shift`，鼠标左键拖拽框选一个矩形区域
   - 在弹窗中输入标签，例如：`Test_Writeback_001`
   - 点击 “Save Annotation / 保存标注”

4. 验证界面上的标注已出现
   - A 或 B 的标注叠加层出现矩形框
   - 右侧 QC A / QC B 列表中出现该标注条目

5. 验证 `type.json` 已写入
   - 打开步骤 1 指定的外部 `type.json`
   - 定位到对应版本：`versions[].id === <versionId>`
   - 预期：`versions[].annotations` 数组新增一条记录，至少包含：
     - `label === "Test_Writeback_001"`
     - `frame === 当前帧`
     - `x/y/width/height` 为 0-100 的百分比数值

## 预期结果

- 界面新增标注后，无需手动保存，外部 `type.json` 中对应版本的 `annotations` 自动持久化更新
- 重新刷新页面后，标注仍然存在（通过读取同一个外部 `type.json` 恢复）
