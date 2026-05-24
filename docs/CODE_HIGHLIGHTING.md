# 代码高亮

## 概览

Mominus 使用 Astro 内置 Markdown/Shiki 能力，并在 `astro.config.mjs` 中挂载了多组 Shiki transformers 与一个 rehype 兜底插件。

对应实现：

- `astro.config.mjs`
- `src/utils/shiki-transformer-title.mjs`
- `src/utils/rehype-code-title.mjs`
- `src/components/ui/CodeBlock.astro`
- `src/styles/codeblock.css`

## 已支持能力

- 双主题代码高亮：`github-light` / `github-dark-dimmed`
- 文件名标题栏
- 行号
- Diff 增删标记
- 行高亮
- 词级高亮
- Focus 模式
- Error / Warning 行标记
- 复制按钮

## 文件名语法

支持以下 meta 字段：

````md
```ts title="src/app.ts"
```
````

````md
```ts file="src/app.ts"
```
````

````md
```ts filename="src/app.ts"
```
````

## 常用标记

### Diff

````md
```ts
const added = true // [!code ++]
const removed = false // [!code --]
```
````

### 行高亮

````md
```ts
const active = true // [!code highlight]
```
````

### Focus

````md
```ts
const important = true // [!code focus]
```
````

### Error / Warning

````md
```ts
throw new Error('boom') // [!code error]
console.warn('careful') // [!code warning]
```
````

### 元数据行高亮

````md
```ts {1,3-5}
```
````

### 元数据词高亮

````md
```ts /token/
```
````

## 降级行为

如果某种语言不在当前 Shiki 语言列表中，构建时会回退到 `plaintext`。这不会导致构建失败，但会丢失对应语言的语法着色。

## 自定义建议

- 修改主题：编辑 `astro.config.mjs`
- 修改按钮/标题栏样式：编辑 `src/styles/codeblock.css`
- 修改复制按钮逻辑：编辑 `src/components/ui/CodeBlock.astro`
