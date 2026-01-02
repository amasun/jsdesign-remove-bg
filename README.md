# 即时设计 Remove BG 插件

即时设计插件，一键移除图片背景（使用 https://www.remove.bg/ API）。

![Preview](https://aaroniker.me/removebg.gif)

## 使用说明

### 安装方式

1. 在即时设计中打开插件开发模式
2. 选择 `插件 -> 开发 -> 新建插件`
3. 点击 `选择 manifest.json`，找到本插件目录中的 `manifest.json` 文件
4. 即可使用

### 功能步骤

1. **设置 API Key**（首次使用）
   - 前往 [remove.bg 网站](https://www.remove.bg/r/mH3mbkczVmPg3G9os2bsbgUr) 注册免费账户（需要确认邮箱）
   - 在 [API Key 页面](https://www.remove.bg/profile#api-key) 获取你的 API Key
   - 在即时设计中选择 `插件 -> Remove BG -> Set API Key`，输入并保存

2. **移除图片背景**
   - 在即时设计中选择一个包含图片的图层（矩形、椭圆、多边形、星形、矢量或文本）
   - 选择 `插件 -> Remove BG -> Run`
   - 插件会自动移除背景并显示消耗的 credits 数量

## 开发

### 克隆项目

```shell
git clone https://github.com/aaroniker/figma-remove-bg.git
cd figma-remove-bg
```

### 安装依赖并构建

```shell
npm install
npm run build
# 或者监听模式: npm run dev
```

### 开发调试

1. 构建完成后，在即时设计 Desktop 中打开一个项目
2. 选择 `插件 -> 开发 -> 新建插件`
3. 点击 `选择 manifest.json`，找到本插件目录中的 `manifest.json` 文件
4. 完成后可以在 `插件 -> 开发 -> Remove BG -> Run/Set API Key` 中测试

## 支持的图层类型

- 矩形 (RECTANGLE)
- 椭圆 (ELLIPSE)
- 多边形 (POLYGON)
- 星形 (STAR)
- 矢量 (VECTOR)
- 文本 (TEXT)

## 技术栈

- TypeScript
- React
- SCSS
- Webpack

## 待办事项

- [ ] 显示可用/已使用的 credits 统计信息
- [ ] 更多选项，例如：图片尺寸
- [ ] 支持选择多个图层

## 原作者

- Aaron Iker ([Twitter](https://twitter.com/aaroniker_me))

## 移植说明

本插件从 [Figma](https://www.figma.com/) 移植到 [即时设计](https://js.design/)，感谢即时设计提供与 Figma 兼容的插件 API。

## 许可证

MIT
