import { fits, rooms, tables, type RoomId, type Table } from '@/templates/anjung-telang/data/rooms';

type Props = {
  /** The room to light up. */
  room?: RoomId | null;
  onRoom?: (id: RoomId) => void;
  /** Table picking: the party size decides which tables are solid. */
  party?: number;
  table?: string;
  onTable?: (id: string) => void;
};

/** Seats around a table, as small blocks in the plan. */
function Seats({ table }: { table: Table }) {
  if (table.shape === 'long') {
    return (
      <>
        {Array.from({ length: 7 }, (_, i) => (
          <g key={i}>
            <rect x={-111 + i * 32} y={-62} width={22} height={16} />
            <rect x={-111 + i * 32} y={46} width={22} height={16} />
          </g>
        ))}
      </>
    );
  }
  return (
    <>
      {Array.from({ length: table.seats }, (_, i) => {
        const turn = (360 / table.seats) * i + (table.seats === 2 ? 0 : 45);
        return <rect key={i} x={-11} y={-51} width={22} height={13} transform={`rotate(${turn})`} />;
      })}
    </>
  );
}

/**
 * The plan of the house, drawn from data/rooms.ts. It is a picture with
 * shortcuts: every room and table it lets you tap is also a real control beside
 * it, so the drawing itself is hidden from screen readers.
 */
export function FloorPlan({ room, onRoom, party, table: picked, onTable }: Props) {
  return (
    <svg viewBox="0 0 1000 720" className="at-plan" aria-hidden focusable="false">
      {rooms.map((r) => {
        const on = room === r.id;
        return (
          <g key={r.id} className="at-room" onClick={onRoom ? () => onRoom(r.id) : undefined} style={onRoom ? { cursor: 'pointer' } : undefined}>
            <rect
              x={r.x}
              y={r.y}
              width={r.w}
              height={r.h}
              fill={on ? 'var(--on-soft)' : r.outdoors ? 'var(--yard)' : 'var(--floor)'}
              stroke={r.outdoors ? 'var(--yard-line)' : 'var(--line)'}
              strokeWidth={r.outdoors ? 3 : 8}
              strokeDasharray={r.outdoors ? '4 12' : undefined}
              strokeLinecap="round"
            />
            <text x={r.x + 18} y={r.y + 40} fontSize="27" fill={r.outdoors ? 'var(--yard-line)' : 'var(--line)'}>
              {r.name}
            </text>
          </g>
        );
      })}

      <g pointerEvents="none">
        {/* Doorways: gaps in the walls. */}
        <g fill="var(--floor)" stroke="none">
          {[
            [330, 459, 70, 12],
            [454, 190, 12, 70],
            [454, 500, 12, 70],
            [590, 359, 60, 12],
            [759, 200, 12, 50],
            [759, 525, 12, 50],
            [330, 634, 70, 12],
          ].map(([x, y, w, h]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} />
          ))}
        </g>
        {/* Front stairs, veranda rail, garden trellis, kitchen range, prayer mats. */}
        <g stroke="var(--line)" strokeWidth="3" fill="none">
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M${318 - i * 4} ${652 + i * 13}h${94 + i * 8}`} />
          ))}
          {Array.from({ length: 19 }, (_, i) => (
            <path key={i} d={`M256 ${76 + i * 20}h14`} />
          ))}
          <path d="M790 118h160v44H790zM790 140h160M850 118v44M906 118v44M790 250h160v60H790z" />
          <circle cx="820" cy="280" r="17" />
          <circle cx="870" cy="280" r="17" />
          <circle cx="920" cy="280" r="17" />
          <path d="M796 440h44v78h-44zM850 440h44v78h-44zM904 440h44v78h-44zM796 470q22 -22 44 0M850 470q22 -22 44 0M904 470q22 -22 44 0M790 570h160v44H790z" />
        </g>
        <g stroke="var(--yard-line)" strokeWidth="3" fill="none">
          <path d="M36 118h196M36 262h196M36 430h196" strokeDasharray="10 8" />
          {[60, 104, 150, 196].map((x, i) => (
            <path key={x} d={`M${x} ${118 + (i % 2) * 312}c-10 -12 -10 -20 0 -30c10 10 10 18 0 30`} fill="var(--yard-line)" stroke="none" />
          ))}
        </g>
      </g>

      {tables.map((t) => {
        const ok = party === undefined || fits(t, party);
        const on = picked === t.id;
        const pickable = Boolean(onTable) && ok;
        return (
          <g
            key={t.id}
            transform={`translate(${t.x} ${t.y})`}
            data-pick={pickable ? 'yes' : undefined}
            onClick={pickable ? () => onTable?.(t.id) : undefined}
            pointerEvents={onTable ? undefined : 'none'}
          >
            {onTable ? <rect x={t.shape === 'long' ? -125 : -56} y={-64} width={t.shape === 'long' ? 250 : 112} height={128} fill="transparent" /> : null}
            <g fill={on ? 'var(--on)' : ok ? 'var(--line)' : 'var(--mute)'} opacity={on ? 1 : 0.65}>
              <Seats table={t} />
            </g>
            {t.shape === 'long' ? (
              <rect className="at-table" x={-120} y={-38} width={240} height={76} fill={on ? 'var(--on)' : ok && onTable ? 'var(--line)' : 'none'} stroke={on ? 'var(--on)' : ok ? 'var(--line)' : 'var(--mute)'} strokeWidth="4" />
            ) : t.shape === 'square' ? (
              <rect className="at-table" x={-31} y={-31} width={62} height={62} fill={on ? 'var(--on)' : ok && onTable ? 'var(--line)' : 'none'} stroke={on ? 'var(--on)' : ok ? 'var(--line)' : 'var(--mute)'} strokeWidth="4" />
            ) : (
              <circle className="at-table" r={33} fill={on ? 'var(--on)' : ok && onTable ? 'var(--line)' : 'none'} stroke={on ? 'var(--on)' : ok ? 'var(--line)' : 'var(--mute)'} strokeWidth="4" />
            )}
            {onTable ? (
              <text y="8" fontSize="23" textAnchor="middle" fill={ok || on ? 'var(--floor)' : 'var(--mute)'} pointerEvents="none">
                {t.id}
              </text>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
