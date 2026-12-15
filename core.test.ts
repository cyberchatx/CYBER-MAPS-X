// SPDX-License-Identifier: Apache-2.0
import { describe, expect, it } from 'vitest';
function parsePoint(s:string){const m=s.trim().match(/^(-?\d+(?:\.\d+)?)\s*[,; ]\s*(-?\d+(?:\.\d+)?)$/);if(!m)return null;const lat=+m[1],lon=+m[2];return Math.abs(lat)<=90&&Math.abs(lon)<=180?{lat,lon}:null;}
describe('coordinate parsing',()=>{it('accepts valid lat/lon',()=>expect(parsePoint('47.05, 8.31')).toEqual({lat:47.05,lon:8.31}));it('rejects out of range',()=>expect(parsePoint('100, 8')).toBeNull());it('rejects addresses',()=>expect(parsePoint('Luzern')).toBeNull());});
