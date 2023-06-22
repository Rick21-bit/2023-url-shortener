import * as fs from 'fs';
import * as path from 'path';
import { Link } from './types';

const FILE = path.join(__dirname, '..', 'links.json');

export function readLinks(): Link[] {
  if (!fs.existsSync(FILE)) {
    return [];
  }
  return JSON.parse(fs.readFileSync(FILE, 'utf-8')) as Link[];
}

export function writeLinks(links: Link[]): void {
  fs.writeFileSync(FILE, JSON.stringify(links, null, 2));
}

export function generateCode(): string {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let out = '';
  for (let i = 0; i < 6; i++) {
    out += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return out;
}
