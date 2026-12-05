import { describe, expect, it } from 'vitest';
import { nextPart, STAGE_ORDER, STAGE_PARTS } from './stages';

describe('次に進む画面', () => {
  it('同じ段階の次の部分 → 次の段階の最初 → 最後は null（練習は飛ばす）', () => {
    expect(nextPart('tiles', 'explain')).toEqual({ stage: 'tiles', part: 'practice' });
    expect(nextPart('tiles', 'guided')).toEqual({ stage: 'tiles', part: 'practice' });
    expect(nextPart('tiles', 'practice')).toEqual({ stage: 'shape', part: 'explain' });
    expect(nextPart('intro', 'play')).toEqual({ stage: 'tiles', part: 'explain' });
    expect(nextPart('flow', 'explain')).toEqual({ stage: 'strategy', part: 'explain' });
    expect(nextPart('flow', 'guided')).toEqual({ stage: 'strategy', part: 'explain' });
    expect(nextPart('strategy', 'scenarios')).toEqual({ stage: 'finale', part: 'explain' });
    expect(nextPart('finale', 'practice')).toBeNull();
  });

  it('練習以外のすべての部分を順にたどれる', () => {
    let cur: ReturnType<typeof nextPart> = { stage: 'intro', part: 'play' };
    const visited: string[] = [];
    while (cur) {
      visited.push(`${cur.stage}:${cur.part}`);
      cur = nextPart(cur.stage, cur.part);
    }
    expect(visited.length).toBe(STAGE_ORDER.reduce((n, s) => n + STAGE_PARTS[s].filter((p) => p !== 'guided').length, 0));
    expect(visited.some((v) => v.endsWith(':guided'))).toBe(false);
  });
});
