import { modifierTotals } from '@/lib/statblock';
import type { Participant } from '@/types/encounter';

export function HpBadge({ p }: { p: Participant }) {
  const ratio = p.maxHp > 0 ? p.currentHp / p.maxHp : 0;
  const color =
    p.currentHp === 0 ? 'bg-stone-400' : ratio > 0.5 ? 'bg-green-600' : ratio > 0.25 ? 'bg-amber-500' : 'bg-red-600';
  return (
    <div className="w-28">
      <div className="flex justify-between text-xs">
        <span className="font-semibold">
          {p.currentHp}/{p.maxHp} HP
        </span>
        {p.currentHp === 0 && <span className="font-semibold text-red-700">0 HP</span>}
      </div>
      <div className="h-1.5 w-full rounded bg-stone-200">
        <div className={`h-1.5 rounded ${color}`} style={{ width: `${Math.round(ratio * 100)}%` }} />
      </div>
    </div>
  );
}

export function KindBadge({ kind }: { kind: Participant['kind'] }) {
  return (
    <span
      className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${kind === 'player' ? 'bg-blue-100 text-blue-800' : 'bg-red-100 text-red-800'}`}
    >
      {kind === 'player' ? 'PC' : 'NPC'}
    </span>
  );
}

/** Armor Class from the participant's statblock snapshot, with conditional totals (e.g. shield raised). */
export function AcBadge({ p }: { p: Participant }) {
  const { value, modifiers } = p.statblock.ac;
  const conditional = modifiers.length > 0 ? modifierTotals(value, modifiers, false) : '';
  return (
    <span className="whitespace-nowrap text-xs" title={conditional ? `AC ${value} (${conditional})` : 'Armor Class'}>
      <span className="font-semibold">AC {value}</span>
      {conditional && <span className="ml-1 text-stone-500">({conditional})</span>}
    </span>
  );
}
