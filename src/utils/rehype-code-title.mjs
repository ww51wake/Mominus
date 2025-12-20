/**
 * Rehype 插件：代码块文件名处理（备用方案）
 * @module rehype-code-title
 * 
 * 作为 Shiki transformer 的备用方案，在 HTML 层面处理代码块文件名
 * 当 Shiki transformer 未能正确传递属性时提供兜底
 */

import { visit } from 'unist-util-visit';
import { parseCodeMeta, setCodeProperties } from './code-block/index.mjs';

/**
 * 检查节点是否是代码块
 * @param {Object} node - HAST 节点
 * @returns {boolean}
 */
function isCodeBlock(node) {
  if (!node?.properties?.className) return false;
  
  const classes = node.properties.className;
  return classes.some(cls => 
    typeof cls === 'string' && cls.startsWith('language-')
  );
}

/**
 * 处理单个代码元素
 * @param {Object} node - HAST 节点
 */
function processCodeElement(node) {
  if (node.tagName !== 'code' || !isCodeBlock(node)) return;
  
  // 如果已经有 data-code-title，跳过（Shiki transformer 已处理）
  if (node.properties['data-code-title']) return;

  const { title, language } = parseCodeMeta({
    node,
    meta: node.properties.meta,
    className: node.properties.className,
  });

  setCodeProperties(node, title, language);
}

/**
 * 处理 pre 元素及其子 code 元素
 * @param {Object} node - HAST 节点
 */
function processPreElement(node) {
  if (node.tagName !== 'pre') return;
  
  const codeNode = node.children?.[0];
  if (!codeNode || codeNode.tagName !== 'code') return;
  
  // 如果已经有 data-code-title，跳过
  if (node.properties?.['data-code-title']) return;

  const { title, language } = parseCodeMeta({
    node: codeNode,
    meta: codeNode.properties?.meta,
    className: codeNode.properties?.className,
  });

  // 同时设置到 pre 和 code 元素
  setCodeProperties(node, title, language);
  setCodeProperties(codeNode, title, language);
}

/**
 * Rehype 插件
 * @type {import('unified').Plugin<[], import('hast').Root>}
 */
export default function rehypeCodeTitle() {
  return (tree) => {
    visit(tree, 'element', (node) => {
      processCodeElement(node);
      processPreElement(node);
    });
  };
}
