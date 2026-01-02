// @ts-ignore
type ShowUIOptions = any;

// 声明 jsDesign 全局对象
// jsDesign API 与 figma API 完全兼容
declare const jsDesign: any;

// 声明 __html__ 变量
// Webpack 在编译时会注入这个变量，包含 UI HTML 文件的内容
declare const __html__: string;
