import type { AppConfig } from '../types';
import Disk from '../components/Disk/Disk';
import AboutMe from '../apps/AboutMe';
import Projects from '../apps/Projects';
import Terminal from '../apps/Terminal';
import Links from '../apps/Links';
import Alfred from '../apps/Alfred';
import Chengyu from '../apps/Chengyu';
import Poker from '../apps/Poker';
import Trash from '../apps/Trash';
import Treehole from '../apps/Treehole';
import { withVersion } from './version';

export const APPS: AppConfig[] = [
  {
    id: 'disk',
    title: 'MingdaOS',
    icon: 'disk',
    onDesktop: true,
    openAtStart: true,
    defaultSize: { width: 580, height: 480 },
    defaultPosition: { x: 48, y: 72 },
    component: Disk,
  },
  {
    id: 'about',
    title: 'About Me',
    icon: 'about',
    openAtStart: true,
    pinned: true,
    defaultSize: { width: 520, height: 500 },
    defaultPosition: { x: 700, y: 96 },
    component: AboutMe,
  },
  {
    id: 'projects',
    title: 'Projects',
    icon: 'projects',
    pinned: true,
    defaultSize: { width: 660, height: 520 },
    defaultPosition: { x: 420, y: 220 },
    component: Projects,
  },
  {
    id: 'terminal',
    title: 'Terminal',
    icon: 'terminal',
    onDesktop: true,
    pinned: true,
    defaultSize: { width: 640, height: 420 },
    defaultPosition: { x: 200, y: 120 },
    component: Terminal,
  },
  {
    id: 'links',
    title: 'Links',
    icon: 'links',
    pinned: true,
    defaultSize: { width: 420, height: 430 },
    defaultPosition: { x: 240, y: 140 },
    component: Links,
  },
  {
    id: 'alfred',
    title: 'Alfred',
    icon: 'alfred',
    defaultSize: { width: 520, height: 380 },
    defaultPosition: { x: 280, y: 160 },
    component: Alfred,
  },
  {
    id: 'chengyu',
    title: '成语填空',
    icon: 'chengyu',
    defaultSize: { width: 480, height: 470 },
    defaultPosition: { x: 320, y: 180 },
    component: Chengyu,
  },
  {
    id: 'poker',
    title: 'Poker',
    icon: 'poker',
    defaultSize: { width: 500, height: 400 },
    defaultPosition: { x: 360, y: 200 },
    component: Poker,
  },
  {
    id: 'trash',
    title: 'Trash',
    icon: 'trash',
    onDesktop: true,
    defaultSize: { width: 380, height: 300 },
    defaultPosition: { x: 400, y: 220 },
    component: Trash,
  },
  {
    id: 'collab',
    title: 'Collab',
    icon: 'collab',
    onDesktop: true,
    defaultSize: { width: 400, height: 360 },
    defaultPosition: { x: 0, y: 0 },
    component: Links,
    externalUrl: 'https://collab.m1ngdaxie.com/',
  },
  {
    id: 'treehole',
    title: 'Treehole',
    icon: 'treehole',
    defaultSize: { width: 680, height: 520 },
    defaultPosition: { x: 180, y: 100 },
    component: Treehole,
  },
];

const checker = (a: string, b: string) =>
  `conic-gradient(${a} 25%, ${b} 0 50%, ${a} 0 75%, ${b} 0) 0 0 / 8px 8px`;

/** CSS `background` values. */
export const WALLPAPERS = [
  checker('#35b5a2', '#a5e3d3'),
  checker('#ff7a5c', '#ffd9cc'),
  checker('#ff7ab8', '#ffe45c'),
  checker('#5a8dff', '#c6d8ff'),
  checker('#111111', '#ffffff'),
  `url(${withVersion('/wallpaper-city.png')}) center / cover`,
];
