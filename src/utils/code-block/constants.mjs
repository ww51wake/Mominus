/**
 * 代码块功能 - 常量定义
 * @module code-block/constants
 */

/**
 * 文件名属性名称列表（按优先级排序）
 */
export const TITLE_ATTRIBUTES = ['title', 'file', 'filename'];

/**
 * 数据属性名称
 */
export const DATA_ATTRIBUTES = {
  TITLE: 'data-code-title',
  LANGUAGE: 'data-code-language',
  ENHANCED: 'data-enhanced',
};

/**
 * CSS 选择器
 */
export const SELECTORS = {
  CODE_BLOCK: '.astro-code',
  CODE_WRAPPER: '.code-block-wrapper',
  CODE_HEADER: '.code-block-header',
  COPY_BUTTON: '.copy-button',
};

/**
 * CSS 类名
 */
export const CLASS_NAMES = {
  WRAPPER: 'code-block-wrapper',
  HEADER: 'code-block-header',
  FILENAME: 'code-filename',
  COPY_BUTTON: 'copy-button',
  COPIED: 'copied',
};

/**
 * 复制按钮状态恢复时间（毫秒）
 */
export const COPY_RESET_DELAY = 2000;

/**
 * 默认语言标识
 */
export const DEFAULT_LANGUAGE = 'code';
