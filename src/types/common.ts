import type { CSSProperties } from 'react';

export type CSSVars = CSSProperties & { [key: `--${string}`]: string | number };

export type IconName =
  | 'github'
  | 'linkedin'
  | 'external'
  | 'code'
  | 'api'
  | 'server'
  | 'docs'
  | 'sun'
  | 'moon'
  | 'menu'
  | 'close'
  | 'arrow'
  | 'shield'
  | 'accessibility'
  | 'zap'
  | 'check'
  | 'layers'
  | 'database'
  | 'globe'
  | 'lock'
  | 'git'
  | 'box'
  | 'mail'
  | 'rocket';
