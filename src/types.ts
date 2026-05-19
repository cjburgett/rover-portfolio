import type { ReactNode } from 'react';

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ModalItem {
  id: string;
  title: string;
  year?: string;
  role?: string;
  client?: string;
  kind?: string;
  tagline?: string;
  blurb: string;
  longBlurb?: string;
  stack: string[];
  metrics?: string[];
  links?: ProjectLink[];
  visualBg?: string;
  visualLabel?: string;
  visualNode?: ReactNode;
}

export interface Card {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
}
