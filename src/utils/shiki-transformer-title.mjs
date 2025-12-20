/**
 * Shiki Transformer: 保留代码块的文件名信息
 * @module shiki-transformer-title
 * 
 * 在 Shiki 处理代码时将文件名和语言信息添加到 HTML 属性中
 * 这是代码块元数据传递的主要方式
 */

import { parseTitle, setCodeProperties } from './code-block/index.mjs';

/**
 * 从 Shiki options 中获取 meta 字符串
 * @param {Object} options - Shiki transformer options
 * @returns {string}
 */
function getMeta(options) {
  return options?.meta?.__raw || options?.meta || '';
}

/**
 * 处理节点，添加文件名和语言属性
 * @param {Object} node - HAST 节点
 * @param {string} meta - meta 字符串
 * @param {string} lang - 语言标识
 */
function processNode(node, meta, lang) {
  const title = parseTitle(meta);
  setCodeProperties(node, title, lang);
}

/**
 * 创建代码标题 transformer
 * @returns {Object} Shiki transformer 对象
 */
export function transformerCodeTitle() {
  return {
    name: 'transformer-code-title',
    
    // 处理 <pre> 元素
    pre(node) {
      const meta = getMeta(this.options);
      const lang = this.options?.lang || '';
      processNode(node, meta, lang);
    },
    
    // 处理 <code> 元素
    code(node) {
      const meta = getMeta(this.options);
      const lang = this.options?.lang || '';
      processNode(node, meta, lang);
    }
  };
}

export default transformerCodeTitle;
