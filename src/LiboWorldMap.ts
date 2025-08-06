import * as d3 from 'd3';
import { geoPath, geoMercator, geoOrthographic } from 'd3-geo';
import { feature } from 'topojson-client';
import { LiboWorldMapOptions, MapPoint } from './types';
import { worldMapData } from './data/world-map-data';

export class LiboWorldMap {
  private container: HTMLElement;
  private svg!: d3.Selection<SVGSVGElement, unknown, null, undefined>;
  private g!: d3.Selection<SVGGElement, unknown, null, undefined>;
  private projection!: d3.GeoProjection;
  private path!: d3.GeoPath;
  private options: Required<LiboWorldMapOptions>;
  private zoom!: d3.ZoomBehavior<SVGSVGElement, unknown>;
  private points: MapPoint[] = [];
  private isOrthographic = false;

  private defaultOptions: Required<LiboWorldMapOptions> = {
    container: '',
    width: 800,
    height: 500,
    points: [],
    projection: 'mercator',
    enableZoom: true,
    enableDrag: true,
    onPointClick: () => {},
    onCountryClick: () => {},
    onCountryHover: () => {},
    theme: {
      backgroundColor: '#1a1a1a',
      landColor: '#2d2d2d',
      borderColor: '#404040',
      borderHighlightColor: '#00d4ff',
      pointColor: '#ff6b6b',
      pointHighlightColor: '#ff4757'
    }
  };

  constructor(options: LiboWorldMapOptions) {
    this.options = { ...this.defaultOptions, ...options };
    this.container = typeof options.container === 'string' 
      ? document.querySelector(options.container) as HTMLElement
      : options.container;
    
    if (!this.container) {
      throw new Error('Container element not found');
    }

    this.points = this.options.points || [];
    this.isOrthographic = this.options.projection === 'orthographic';
    
    this.init();
  }

  private init(): void {
    this.createSVG();
    this.setupProjection();
    this.setupZoom();
    this.renderMap();
    this.renderPoints();
  }

  private createSVG(): void {
    // Clear existing content
    d3.select(this.container).selectAll('*').remove();

    this.svg = d3.select(this.container)
      .append('svg')
      .attr('width', this.options.width)
      .attr('height', this.options.height)
      .style('background-color', this.options.theme.backgroundColor!);

    this.g = this.svg.append('g');
  }

  private setupProjection(): void {
    if (this.isOrthographic) {
      this.projection = geoOrthographic()
        .scale(200)
        .translate([this.options.width / 2, this.options.height / 2])
        .clipAngle(90);
    } else {
      this.projection = geoMercator()
        .scale(130)
        .translate([this.options.width / 2, this.options.height / 2]);
    }

    this.path = geoPath().projection(this.projection);
  }

  private setupZoom(): void {
    if (!this.options.enableZoom && !this.options.enableDrag) return;

    this.zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.5, 8])
      .on('zoom', (event) => {
        this.g.attr('transform', event.transform);
      });

    if (this.options.enableZoom || this.options.enableDrag) {
      this.svg.call(this.zoom);
    }
  }

  private renderMap(): void {
    const countries = feature(worldMapData as any, worldMapData.objects.countries as any);

    this.g.selectAll('.country')
      .data((countries as any).features)
      .enter()
      .append('path')
      .attr('class', 'country')
      .attr('d', this.path as any)
      .style('fill', this.options.theme.landColor!)
      .style('stroke', this.options.theme.borderColor!)
      .style('stroke-width', 0.5)
      .style('cursor', 'pointer')
      .on('mouseover', (event, d: any) => {
        d3.select(event.currentTarget)
          .style('stroke', this.options.theme.borderHighlightColor!)
          .style('stroke-width', 2);
        
        this.options.onCountryHover(d.properties?.name || 'Unknown', d.properties);
      })
      .on('mouseout', (event) => {
        d3.select(event.currentTarget)
          .style('stroke', this.options.theme.borderColor!)
          .style('stroke-width', 0.5);
      })
      .on('click', (_event, d: any) => {
        this.options.onCountryClick(d.properties?.name || 'Unknown', d.properties);
      });
  }

  private renderPoints(): void {
    const pointsGroup = this.g.selectAll('.point-group')
      .data(this.points)
      .enter()
      .append('g')
      .attr('class', 'point-group')
      .attr('transform', (d) => {
        const coords = this.projection([d.longitude, d.latitude]);
        return coords ? `translate(${coords[0]}, ${coords[1]})` : 'translate(0, 0)';
      });

    // Add ripple effect
    pointsGroup.append('circle')
      .attr('class', 'point-ripple')
      .attr('r', 0)
      .style('fill', 'none')
      .style('stroke', this.options.theme.pointColor!)
      .style('stroke-width', 2)
      .style('opacity', 0.8)
      .transition()
      .duration(2000)
      .ease(d3.easeLinear)
      .attr('r', 20)
      .style('opacity', 0)
      .on('end', function() {
        d3.select(this).attr('r', 0).style('opacity', 0.8);
      });

    // Add main point
    pointsGroup.append('circle')
      .attr('class', 'point')
      .attr('r', 4)
      .style('fill', this.options.theme.pointColor!)
      .style('stroke', '#fff')
      .style('stroke-width', 1)
      .style('cursor', 'pointer')
      .on('mouseover', (event) => {
        d3.select(event.currentTarget)
          .transition()
          .duration(200)
          .attr('r', 6)
          .style('fill', this.options.theme.pointHighlightColor!);
      })
      .on('mouseout', (event) => {
        d3.select(event.currentTarget)
          .transition()
          .duration(200)
          .attr('r', 4)
          .style('fill', this.options.theme.pointColor!);
      })
      .on('click', (_event, d) => {
        this.options.onPointClick(d);
      });

    // Add point labels
    pointsGroup.append('text')
      .attr('class', 'point-label')
      .attr('dy', -10)
      .attr('text-anchor', 'middle')
      .style('fill', '#fff')
      .style('font-size', '12px')
      .style('font-family', 'Arial, sans-serif')
      .style('pointer-events', 'none')
      .text(d => d.name);

    // Restart ripple animation
    this.startRippleAnimation();
  }

  private startRippleAnimation(): void {
    const ripples = this.g.selectAll('.point-ripple');
    
    const animate = () => {
      ripples
        .transition()
        .duration(2000)
        .ease(d3.easeLinear)
        .attr('r', 20)
        .style('opacity', 0)
        .on('end', function() {
          d3.select(this).attr('r', 0).style('opacity', 0.8);
        });
    };

    animate();
    setInterval(animate, 2000);
  }

  public updatePoints(points: MapPoint[]): void {
    this.points = points;
    this.g.selectAll('.point-group').remove();
    this.renderPoints();
  }

  public toggleProjection(): void {
    this.isOrthographic = !this.isOrthographic;
    this.setupProjection();
    
    // Re-render map and points with new projection
    this.g.selectAll('.country')
      .transition()
      .duration(1000)
      .attr('d', this.path as any);
    
    this.g.selectAll('.point-group')
      .transition()
      .duration(1000)
      .attr('transform', (d: any) => {
        const coords = this.projection([d.longitude, d.latitude]);
        return coords ? `translate(${coords[0]}, ${coords[1]})` : 'translate(0, 0)';
      });
  }

  public destroy(): void {
    d3.select(this.container).selectAll('*').remove();
  }

  public resize(width: number, height: number): void {
    this.options.width = width;
    this.options.height = height;
    
    this.svg
      .attr('width', width)
      .attr('height', height);
    
    this.setupProjection();
    this.renderMap();
    this.renderPoints();
  }
}