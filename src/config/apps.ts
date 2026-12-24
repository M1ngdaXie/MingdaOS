import type { AppConfig } from '../types';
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
    id: 'about',
    title: 'About Me',
    icon: 'about',
    pinned: true,
    defaultSize: { width: 580, height: 520 },
    defaultPosition: { x: 120, y: 80 },
    component: AboutMe,
    desktopPosition: { col: 0, row: 0 },
  },
  {
    id: 'projects',
    title: 'Projects',
    icon: 'projects',
    pinned: true,
    defaultSize: { width: 660, height: 500 },
    defaultPosition: { x: 160, y: 100 },
    component: Projects,
    desktopPosition: { col: 1, row: 0 },
  },
  {
    id: 'terminal',
    title: 'Terminal',
    icon: 'terminal',
    pinned: true,
    defaultSize: { width: 640, height: 420 },
    defaultPosition: { x: 200, y: 120 },
    component: Terminal,
    desktopPosition: { col: 0, row: 1 },
  },
  {
    id: 'links',
    title: 'Links',
    icon: 'links',
    pinned: true,
    defaultSize: { width: 420, height: 430 },
    defaultPosition: { x: 240, y: 140 },
    component: Links,
    desktopPosition: { col: 1, row: 1 },
  },
  {
    id: 'alfred',
    title: 'Alfred',
    icon: 'alfred',
    defaultSize: { width: 520, height: 380 },
    defaultPosition: { x: 280, y: 160 },
    component: Alfred,
    desktopPosition: { col: 0, row: 2 },
  },
  {
    id: 'chengyu',
    title: '成语填空',
    icon: 'chengyu',
    defaultSize: { width: 480, height: 470 },
    defaultPosition: { x: 320, y: 180 },
    component: Chengyu,
    desktopPosition: { col: 1, row: 2 },
  },
  {
    id: 'poker',
    title: 'Poker',
    icon: 'poker',
    defaultSize: { width: 500, height: 400 },
    defaultPosition: { x: 360, y: 200 },
    component: Poker,
    desktopPosition: { col: 0, row: 3 },
  },
  {
    id: 'trash',
    title: 'Trash',
    icon: 'trash',
    defaultSize: { width: 380, height: 300 },
    defaultPosition: { x: 400, y: 220 },
    component: Trash,
    desktopPosition: { col: 1, row: 3 },
  },
  {
    id: 'collab',
    title: 'Collab',
    icon: 'collab',
    defaultSize: { width: 400, height: 360 },
    defaultPosition: { x: 0, y: 0 },
    component: Links,
    desktopPosition: { col: 0, row: 4 },
    externalUrl: 'https://collab.m1ngdaxie.com/',
  },
  {
    id: 'treehole',
    title: 'Treehole',
    icon: 'treehole',
    defaultSize: { width: 680, height: 520 },
    defaultPosition: { x: 180, y: 100 },
    component: Treehole,
    desktopPosition: { col: 1, row: 4 },
  },
];

export const WALLPAPERS = [
  '/wallpaper-farm-day.png',
  '/wallpaper-farm-sunset.png',
  '/wallpaper-farm-night.png',
  '/wallpaper-farm-snow.png',
  '/wallpaper-city.png',
].map(withVersion);

/** Index of the wallpaper that matches the visitor's local time of day. */
export function wallpaperForHour(hour: number): number {
  if (hour >= 6 && hour < 17) return 0;
  if (hour >= 17 && hour < 20) return 1;
  return 2;
}
