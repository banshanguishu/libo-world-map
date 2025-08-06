import { LiboWorldMap } from './LiboWorldMap';
import { MapPoint } from './types';

// 示例标记点数据
const samplePoints: MapPoint[] = [
  {
    id: '1',
    name: '北京',
    latitude: 39.9042,
    longitude: 116.4074,
    data: { population: '21,540,000' }
  },
  {
    id: '2',
    name: '纽约',
    latitude: 40.7128,
    longitude: -74.0060,
    data: { population: '8,336,817' }
  },
  {
    id: '3',
    name: '伦敦',
    latitude: 51.5074,
    longitude: -0.1278,
    data: { population: '9,648,110' }
  }
];

// 创建地图实例
const map = new LiboWorldMap({
  container: '#map-container',
  width: 1000,
  height: 600,
  projection: 'mercator',
  enableZoom: true,
  enableDrag: true,
  points: [],
  onPointClick: (point) => {
    updateEventInfo(`点击了标记点: ${point.name} (${point.latitude}, ${point.longitude})`);
  },
  onCountryClick: (country) => {
    updateEventInfo(`点击了国家: ${country}`);
  },
  onCountryHover: (country) => {
    updateEventInfo(`鼠标悬停在国家: ${country}`);
  },
  theme: {
    backgroundColor: '#1a1a1a',
    landColor: '#2d2d2d',
    borderColor: '#404040',
    borderHighlightColor: '#409EFF',
    pointColor: '#409EFF',
    pointHighlightColor: '#409EFF'
  }
});

// 事件信息显示
function updateEventInfo(message: string) {
  const eventInfo = document.getElementById('event-info');
  if (eventInfo) {
    eventInfo.textContent = message;
  }
}

// 按钮事件处理
document.getElementById('toggle-projection')?.addEventListener('click', () => {
  map.toggleProjection();
  updateEventInfo('切换了投影模式');
});

document.getElementById('add-points')?.addEventListener('click', () => {
  map.updatePoints(samplePoints);
  updateEventInfo('添加了示例标记点');
});

document.getElementById('clear-points')?.addEventListener('click', () => {
  map.updatePoints([]);
  updateEventInfo('清除了所有标记点');
});

// 窗口大小调整
window.addEventListener('resize', () => {
  const container = document.getElementById('map-container');
  if (container) {
    const rect = container.getBoundingClientRect();
    map.resize(rect.width, 600);
  }
});

// 初始化信息
updateEventInfo('LiboWorldMap 组件已初始化完成');