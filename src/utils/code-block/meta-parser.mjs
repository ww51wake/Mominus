/**
 * 代码块 Meta 解析工具
 * @module code-block/meta-parser
 * 
 * 统一处理代码块元数据的解析，消除重复代码
 */

import { TITLE_ATTRIBUTES, DEFAULT_LANGUAGE } from './constants.mjs';

/**
 * 构建属性匹配正则表达式
 * @param {string} attr - 属性名
 * @returns {RegExp}
 */
function buildAttrRegex(attr) {
  return new RegExp(`${attr}="([^"]+)"`);
}

/**
 * 从 meta 字符串中解析文件名
 * 支持 title="xxx", file="xxx", filename="xxx" 三种语法
 * 
 * @param {string} meta - 代码块的 meta 字符串
 * @returns {string | null} 解析出的文件名，未找到返回 null
 * 
 * @example
 * parseTitle('title="app.js"') // => 'app.js'
 * parseTitle('file="src/utils.ts"') // => 'src/utils.ts'
 * parseTitle('some-other-meta') // => null
 */
export function parseTitle(meta) {
  if (!meta || typeof meta !== 'string') {
    return null;
  }

  for (const attr of TITLE_ATTRIBUTES) {
    const regex = buildAttrRegex(attr);
    const match = meta.match(regex);
    if (match?.[1]) {
      return match[1];
    }
  }

  return null;
}

/**
 * 从 CSS 类名中提取语言标识
 * 
 * @param {string | string[]} className - 类名字符串或数组
 * @returns {string} 语言标识，默认返回 'code'
 * 
 * @example
 * parseLanguage('language-javascript') // => 'javascript'
 * parseLanguage(['astro-code', 'language-typescript']) // => 'typescript'
 */
export function parseLanguage(className) {
  if (!className) {
    return DEFAULT_LANGUAGE;
  }

  const classes = Array.isArray(className) ? className : [className];
  
  for (const cls of classes) {
    if (typeof cls === 'string' && cls.startsWith('language-')) {
      return cls.replace('language-', '');
    }
  }

  return DEFAULT_LANGUAGE;
}

/**
 * 从多个来源解析代码块元数据
 * 
 * @param {Object} options
 * @param {Object} [options.node] - HAST 节点
 * @param {string} [options.meta] - meta 字符串
 * @param {string} [options.className] - 类名
 * @returns {{ title: string | null, language: string }}
 */
export function parseCodeMeta({ node, meta, className }) {
  // 优先从 meta 解析
  let title = parseTitle(meta);

  // 如果没有，尝试从节点属性获取
  if (!title && node?.properties) {
    const props = node.properties;
    title = props['data-code-title'] || 
            props['data-title'] || 
            props.title ||
            parseTitle(props.meta);
  }

  // 解析语言
  const language = parseLanguage(className || node?.properties?.className);

  return { title, language };
}

/**
 * 为 HAST 节点设置代码块属性
 * 
 * @param {Object} node - HAST 节点
 * @param {string | null} title - 文件名
 * @param {string} language - 语言标识
 */
export function setCodeProperties(node, title, language) {
  if (!node) return;
  
  node.properties = node.properties || {};

  if (title) {
    node.properties['data-code-title'] = title;
  }

  if (language) {
    node.properties['data-code-language'] = language;
  }
}
