# LiboWorldMap

一个轻量级、功能丰富的世界地图组件，基于 D3.js 构建，支持交互式操作和自定义标记点。

## 特性

- 🌍 **双投影模式**: 支持平面地图(Mercator)和球体地图(Orthographic)切换
- 🎨 **暗色主题**: 内置暗色系主题，地图边界高亮显示
- 📍 **动态标记**: 支持经纬度打点，标记点具有高亮和涟漪动画效果
- 🖱️ **交互功能**: 支持拖拽移动、滚轮缩放等基础操作
- 🗺️ **国家交互**: 鼠标悬停国家边界高亮，支持点击事件
- 🎯 **事件系统**: 完整的事件回调系统，支持标记点和国家区域交互
- 📦 **轻量级**: 基于 D3.js 和 Rollup 构建，体积小巧
- 🔧 **易于使用**: 简单的 API 设计，npm 安装即用

## 安装

```bash
npm install libo-world-map
```

## 基础使用

```javascript
import { LiboWorldMap } from 'libo-world-map';

// 创建地图实例
const map = new LiboWorldMap({
  container: '#map-container', // 容器选择器或 DOM 元素
  width: 800,
  height: 500,
  projection: 'mercator', // 'mercator' 或 'orthographic'
  enableZoom: true,
  enableDrag: true,
  points: [
    {
      id: '1',
      name: '北京',
      latitude: 39.9042,
      longitude: 116.4074,
      data: { population: '21,540,000' }
    }
  ],
  onPointClick: (point) => {
    console.log('点击了标记点:', point);
  },
  onCountryClick: (country, properties) => {
    console.log('点击了国家:', country);
  },
  onCountryHover: (country, properties) => {
    console.log('悬停在国家:', country);
  }
});
```

## API 文档

### LiboWorldMapOptions

| 属性 | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `container` | `string \| HTMLElement` | - | 地图容器，必需 |
| `width` | `number` | `800` | 地图宽度 |
| `height` | `number` | `500` | 地图高度 |
| `points` | `MapPoint[]` | `[]` | 标记点数组 |
| `projection` | `'mercator' \| 'orthographic'` | `'mercator'` | 投影模式 |
| `enableZoom` | `boolean` | `true` | 是否启用缩放 |
| `enableDrag` | `boolean` | `true` | 是否启用拖拽 |
| `onPointClick` | `(point: MapPoint) => void` | - | 标记点点击回调 |
| `onCountryClick` | `(country: string, properties: any) => void` | - | 国家点击回调 |
| `onCountryHover` | `(country: string, properties: any) => void` | - | 国家悬停回调 |
| `theme` | `ThemeOptions` | - | 主题配置 |

### MapPoint

```typescript
interface MapPoint {
  id: string;        // 唯一标识
  name: string;      // 显示名称
  latitude: number;  // 纬度
  longitude: number; // 经度
  data?: any;        // 附加数据
}
```

### ThemeOptions

```typescript
interface ThemeOptions {
  backgroundColor?: string;      // 背景色
  landColor?: string;           // 陆地颜色
  borderColor?: string;         // 边界颜色
  borderHighlightColor?: string; // 边界高亮颜色
  pointColor?: string;          // 标记点颜色
  pointHighlightColor?: string; // 标记点高亮颜色
}
```

## 方法

### updatePoints(points: MapPoint[])
更新地图上的标记点。

```javascript
map.updatePoints([
  {
    id: '2',
    name: '上海',
    latitude: 31.2304,
    longitude: 121.4737
  }
]);
```

### toggleProjection()
切换投影模式（平面/球体）。

```javascript
map.toggleProjection();
```

### resize(width: number, height: number)
调整地图尺寸。

```javascript
map.resize(1000, 600);
```

### destroy()
销毁地图实例，清理 DOM。

```javascript
map.destroy();
```

## 开发

```bash
# 安装依赖
pnpm install

# 开发模式
pnpm dev

# 构建
pnpm build

# 类型检查
pnpm check
```

## 许可证

MIT License

## 作者

Libo
