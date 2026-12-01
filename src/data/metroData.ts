export interface MetroLine {
  uid: string;
  id: string;
  name: string;
  color: string;
  isLoop: boolean;
  stations: string[];
}

export interface MetroTransfer {
  stations: string[];
  type: 'in_station' | 'out_of_station';
  note: string;
}

export interface MetroNetworkData {
  lines: MetroLine[];
  transfers: MetroTransfer[];
}

export const METRO_NETWORK: MetroNetworkData = {
  lines: [
    {
      uid: 'R',
      id: 'R',
      name: '紅線 (Line R)',
      color: '#D32F2F',
      isLoop: false,
      stations: [
        '斯和',
        '斯和倉庫',
        '斯和斜塔',
        '競技場',
        '西海',
        '翠湖台',
        '邊境',
        '八千代',
        '八千山',
        '新八千代',
        '青野港',
        '青野',
      ],
    },
    {
      uid: 'BL',
      id: 'BL',
      name: '深藍線 (Line BL)',
      color: '#1976D2',
      isLoop: false,
      stations: [
        '小坂',
        '水坑',
        '群玉閣',
        '沙海',
        '斯和宮',
        '斯和鐵塔',
        '新斯和',
        '後山',
        '快樂島',
      ],
    },
    {
      uid: 'LB',
      id: 'LB',
      name: '淺藍線 (Line LB)',
      color: '#29B6F6',
      isLoop: false,
      stations: [
        '斯和',
        '舊城',
        '黃金公路',
        '南斯和',
        '翠湖台',
        '守矢',
        '博物館',
        '盆地外',
        '神宮寺',
        '西特樂',
        '黃金町',
        '坂本(前田)',
      ],
    },
    {
      uid: 'O_BRANCH',
      id: 'O',
      name: '橘線支線 (Line O)',
      color: '#F57C00',
      isLoop: false,
      stations: ['三河', '新社區', '南金山', '大草原', '秋宮', '大橋頭'],
    },
    {
      uid: 'O_MAIN',
      id: 'O',
      name: '橘線主線 (Line O)',
      color: '#F57C00',
      isLoop: false,
      stations: [
        '守矢',
        '亞東',
        '藍眼湖',
        '大和',
        '大橋頭',
        '斯和宮',
        '斯和',
        '斯岡',
      ],
    },
    {
      uid: 'LG',
      id: 'LG',
      name: '淺綠線 (Line LG)',
      color: '#66BB6A',
      isLoop: false,
      stations: [
        '南斯和前',
        '八千代軍港',
        '千島',
        '斯和空港第二航廈',
        '斯和空港第一航廈',
        '墨魚紀念公園',
        '八千代',
        '市役所前',
        '西宮',
        '南西宮',
        '外苑',
        '新八千代',
      ],
    },
    {
      uid: 'LR',
      id: 'LR',
      name: '淺紅線 (Line LR)',
      color: '#FF7F7F',
      isLoop: false,
      stations: [
        '八千代港',
        '北部沙丘',
        '珠洲角',
        '西宮',
        '八千代山',
        '羽前',
        '斯和空港第一航廈',
        '新八千代',
      ],
    },
    {
      uid: 'P',
      id: 'P',
      name: '紫線 (Line P)',
      color: '#AB47BC',
      isLoop: false,
      stations: ['北坂', '中木町', '坂本(前田)', '新坂', '島尻(動物園前)'],
    },
    {
      uid: 'CY',
      id: 'CY',
      name: '青線 (Line CY)',
      color: '#00ACC1',
      isLoop: true,
      stations: [
        '天守',
        '螭吻砦',
        '真經津湖',
        '真經櫻城',
        '不破關',
        '邊和城',
        '真田丸',
      ],
    },
    {
      uid: 'G_WEST',
      id: 'G_WEST',
      name: '纜車 (不破關線)',
      color: '#81C784',
      isLoop: false,
      stations: ['不破關', '新川', '神宮寺'],
    },
  ],
  transfers: [
    {
      stations: ['真經櫻城', '三河'],
      type: 'out_of_station',
      note: '虛線連通站外轉乘（CY線、O線、服鐵）',
    },
    {
      stations: ['不破關'],
      type: 'in_station',
      note: 'CY環狀線 與 纜車 轉乘',
    },
    {
      stations: ['神宮寺'],
      type: 'in_station',
      note: 'LB淺藍線 與 纜車 轉乘',
    },
    {
      stations: ['坂本(前田)'],
      type: 'in_station',
      note: 'LB淺藍線、P紫線、服鐵 轉乘',
    },
    {
      stations: ['秋宮'],
      type: 'out_of_station',
      note: '虛線連通站外轉乘（O橘線支線 ↔ 支線轉乘）',
    },
    {
      stations: ['守矢'],
      type: 'in_station',
      note: 'LB淺藍線 與 O橘線 轉乘',
    },
    {
      stations: ['大橋頭'],
      type: 'in_station',
      note: 'O橘線主線 與 O橘線支線 轉乘',
    },
    {
      stations: ['斯和宮'],
      type: 'in_station',
      note: 'BL深藍線 與 O橘線主線 轉乘',
    },
    {
      stations: ['斯和斜塔', '斯和鐵塔'],
      type: 'in_station',
      note: 'R紅線 與 BL深藍線 轉乘',
    },
    {
      stations: ['斯和'],
      type: 'in_station',
      note: 'R紅線、LB淺藍線、O橘線主線 轉乘',
    },
    {
      stations: ['翠湖台'],
      type: 'in_station',
      note: 'R紅線 與 LB淺藍線 轉乘',
    },
    {
      stations: ['八千代'],
      type: 'in_station',
      note: 'R紅線、LG淺綠線、服鐵 轉乘',
    },
    {
      stations: ['西宮'],
      type: 'in_station',
      note: 'LG淺綠線 與 LR淺紅線 轉乘',
    },
    {
      stations: ['八千山', '八千代山'],
      type: 'in_station',
      note: 'R紅線 與 LR淺紅線 轉乘',
    },
    {
      stations: ['斯和空港第一航廈'],
      type: 'in_station',
      note: 'LG淺綠線 與 LR淺紅線 轉乘',
    },
    {
      stations: ['新八千代'],
      type: 'in_station',
      note: 'R紅線、LG淺綠線、LR淺紅線、服鐵 轉乘',
    },
  ],
};

export type RoutePreference = 'fewest-transfers' | 'shortest-stops';

export interface RouteSegment {
  lineUid: string;
  lineId: string;
  lineName: string;
  lineColor: string;
  isLoop: boolean;
  fromStation: string;
  toStation: string;
  directionTerminus: string;
  stopsCount: number;
  stations: string[];
  transferAfter?: {
    atStation: string;
    toStation?: string;
    toLineUid: string;
    toLineId: string;
    toLineName: string;
    toLineColor: string;
    transferType: 'in_station' | 'out_of_station';
    note: string;
  };
}

export interface PlannedRoute {
  id: string;
  label: '推薦路線' | '備選路線';
  totalStops: number;
  transferCount: number;
  estimatedMinutes: number;
  segments: RouteSegment[];
  signature: string;
}

interface GraphEdge {
  toState: string;
  toStation: string;
  toLineUid: string;
  kind: 'ride' | 'transfer';
  directionTerminus?: string;
  transferType?: 'in_station' | 'out_of_station';
  transferNote?: string;
}

function makeStateKey(station: string, lineUid: string): string {
  return `${station}@@${lineUid}`;
}

const LINE_MAP = new Map<string, MetroLine>(
  METRO_NETWORK.lines.map((line) => [line.uid, line])
);

const STATION_LINES_MAP = new Map<string, string[]>();
for (const line of METRO_NETWORK.lines) {
  for (const st of line.stations) {
    const existing = STATION_LINES_MAP.get(st) ?? [];
    if (!existing.includes(line.uid)) {
      existing.push(line.uid);
    }
    STATION_LINES_MAP.set(st, existing);
  }
}

export function getAllUniqueStations(): string[] {
  return Array.from(STATION_LINES_MAP.keys());
}

function findTransferMeta(
  stationA: string,
  stationB: string
): { type: 'in_station' | 'out_of_station'; note: string } {
  for (const t of METRO_NETWORK.transfers) {
    if (
      stationA === stationB &&
      t.stations.length === 1 &&
      t.stations[0] === stationA
    ) {
      return { type: t.type, note: t.note };
    }
    if (
      stationA !== stationB &&
      t.stations.includes(stationA) &&
      t.stations.includes(stationB)
    ) {
      return { type: t.type, note: t.note };
    }
  }
  return { type: 'in_station', note: '站內轉乘' };
}

function buildGraph(): Map<string, GraphEdge[]> {
  const adj = new Map<string, GraphEdge[]>();

  const addEdge = (from: string, edge: GraphEdge) => {
    const list = adj.get(from) ?? [];
    list.push(edge);
    adj.set(from, list);
  };

  for (const line of METRO_NETWORK.lines) {
    const n = line.stations.length;
    for (let i = 0; i < n; i++) {
      const curr = line.stations[i];
      const currKey = makeStateKey(curr, line.uid);

      if (line.isLoop) {
        const nextIdx = (i + 1) % n;
        const prevIdx = (i - 1 + n) % n;
        const nextSt = line.stations[nextIdx];
        const prevSt = line.stations[prevIdx];

        addEdge(currKey, {
          toState: makeStateKey(nextSt, line.uid),
          toStation: nextSt,
          toLineUid: line.uid,
          kind: 'ride',
          directionTerminus: `順時針方向（往 ${nextSt}）`,
        });

        addEdge(currKey, {
          toState: makeStateKey(prevSt, line.uid),
          toStation: prevSt,
          toLineUid: line.uid,
          kind: 'ride',
          directionTerminus: `逆時針方向（往 ${prevSt}）`,
        });
      } else {
        if (i + 1 < n) {
          const nextSt = line.stations[i + 1];
          addEdge(currKey, {
            toState: makeStateKey(nextSt, line.uid),
            toStation: nextSt,
            toLineUid: line.uid,
            kind: 'ride',
            directionTerminus: line.stations[n - 1],
          });
        }
        if (i - 1 >= 0) {
          const prevSt = line.stations[i - 1];
          addEdge(currKey, {
            toState: makeStateKey(prevSt, line.uid),
            toStation: prevSt,
            toLineUid: line.uid,
            kind: 'ride',
            directionTerminus: line.stations[0],
          });
        }
      }
    }
  }

  // Same-station multi-line transfers
  for (const [station, lineUids] of STATION_LINES_MAP.entries()) {
    if (lineUids.length < 2) continue;
    const meta = findTransferMeta(station, station);
    for (let i = 0; i < lineUids.length; i++) {
      for (let j = 0; j < lineUids.length; j++) {
        if (i === j) continue;
        addEdge(makeStateKey(station, lineUids[i]), {
          toState: makeStateKey(station, lineUids[j]),
          toStation: station,
          toLineUid: lineUids[j],
          kind: 'transfer',
          transferType: meta.type,
          transferNote: meta.note,
        });
      }
    }
  }

  // Multi-station transfers (both out_of_station like 真經櫻城<->三河 and cross-named interchanges like 斯和斜塔<->斯和鐵塔)
  for (const t of METRO_NETWORK.transfers) {
    if (t.stations.length < 2) continue;
    for (let a = 0; a < t.stations.length; a++) {
      for (let b = 0; b < t.stations.length; b++) {
        if (a === b) continue;
        const stA = t.stations[a];
        const stB = t.stations[b];
        const linesA = STATION_LINES_MAP.get(stA) ?? [];
        const linesB = STATION_LINES_MAP.get(stB) ?? [];
        for (const lA of linesA) {
          for (const lB of linesB) {
            if (lA === lB) continue;
            addEdge(makeStateKey(stA, lA), {
              toState: makeStateKey(stB, lB),
              toStation: stB,
              toLineUid: lB,
              kind: 'transfer',
              transferType: t.type,
              transferNote: t.note,
            });
          }
        }
      }
    }
  }

  return adj;
}

const GRAPH = buildGraph();

interface SearchPath {
  states: { station: string; lineUid: string }[];
  edges: GraphEdge[];
  stops: number;
  transfers: number;
}

const STATION_ALIASES: Record<string, string[]> = {
  斯和斜塔: ['斯和鐵塔'],
  斯和鐵塔: ['斯和斜塔'],
  八千山: ['八千代山'],
  八千代山: ['八千山'],
};

function isGoalStation(currStation: string, endStation: string): boolean {
  if (currStation === endStation) return true;
  return (STATION_ALIASES[endStation] ?? []).includes(currStation);
}

function runDijkstra(
  startStation: string,
  endStation: string,
  preference: RoutePreference,
  penalizedLineUids: Set<string> = new Set(),
  blockedTransferStations: Set<string> = new Set()
): SearchPath | null {
  const startCandidates = [startStation, ...(STATION_ALIASES[startStation] ?? [])];
  const dist = new Map<string, number>();
  const parent = new Map<
    string,
    { prevState: string | null; edge: GraphEdge | null; station: string; lineUid: string }
  >();
  const stopsMap = new Map<string, number>();
  const transfersMap = new Map<string, number>();
  const visited = new Set<string>();

  const queue: { state: string; cost: number }[] = [];

  for (const st of startCandidates) {
    const lines = STATION_LINES_MAP.get(st) ?? [];
    for (const lUid of lines) {
      const key = makeStateKey(st, lUid);
      if (dist.has(key)) continue;
      dist.set(key, 0);
      stopsMap.set(key, 0);
      transfersMap.set(key, 0);
      parent.set(key, {
        prevState: null,
        edge: null,
        station: st === startStation ? st : `${startStation}`,
        lineUid: lUid,
      });
      queue.push({ state: key, cost: 0 });
    }
  }

  if (queue.length === 0) return null;

  let bestGoalKey: string | null = null;
  let bestGoalCost = Infinity;

  while (queue.length > 0) {
    queue.sort((a, b) => a.cost - b.cost);
    const current = queue.shift()!;
    const { state, cost } = current;

    if (visited.has(state)) continue;
    visited.add(state);

    const [currStation] = state.split('@@');
    if (isGoalStation(currStation, endStation)) {
      if (cost < bestGoalCost) {
        bestGoalCost = cost;
        bestGoalKey = state;
      }
      continue;
    }

    const currStops = stopsMap.get(state) ?? 0;
    const currTransfers = transfersMap.get(state) ?? 0;
    const currInfo = parent.get(state);
    const edges = GRAPH.get(state) ?? [];

    for (const edge of edges) {
      if (edge.kind === 'transfer') {
        if (currStops === 0) continue;
        if (currInfo?.edge?.kind === 'transfer') continue;
        if (isGoalStation(edge.toStation, endStation)) continue;
        if (blockedTransferStations.has(currStation)) continue;
      }

      const stepStops = edge.kind === 'ride' ? 1 : 0;
      const stepTransfers = edge.kind === 'transfer' ? 1 : 0;
      const outOfStationBias =
        edge.kind === 'transfer' && edge.transferType === 'out_of_station' ? 3 : 0;
      const penalty =
        edge.kind === 'ride' && penalizedLineUids.has(edge.toLineUid) ? 6 : 0;

      const stepCost =
        preference === 'fewest-transfers'
          ? stepTransfers * 1000 + stepStops * 1 + outOfStationBias + penalty
          : stepStops * 100 + stepTransfers * 15 + outOfStationBias + penalty;

      const nextCost = cost + stepCost;
      const prevBest = dist.get(edge.toState) ?? Infinity;

      if (nextCost < prevBest) {
        dist.set(edge.toState, nextCost);
        stopsMap.set(edge.toState, currStops + stepStops);
        transfersMap.set(edge.toState, currTransfers + stepTransfers);
        parent.set(edge.toState, {
          prevState: state,
          edge,
          station: edge.toStation,
          lineUid: edge.toLineUid,
        });
        queue.push({ state: edge.toState, cost: nextCost });
      }
    }
  }

  if (!bestGoalKey) return null;

  const states: { station: string; lineUid: string }[] = [];
  const edges: GraphEdge[] = [];
  let cursor: string | null = bestGoalKey;

  while (cursor) {
    const info = parent.get(cursor);
    if (!info) break;
    states.unshift({ station: info.station, lineUid: info.lineUid });
    if (info.edge) {
      edges.unshift(info.edge);
    }
    cursor = info.prevState;
  }

  return {
    states,
    edges,
    stops: stopsMap.get(bestGoalKey) ?? 0,
    transfers: transfersMap.get(bestGoalKey) ?? 0,
  };
}

function convertToPlannedRoute(
  searchPath: SearchPath,
  label: '推薦路線' | '備選路線',
  index: number
): PlannedRoute {
  const segments: RouteSegment[] = [];

  for (let i = 0; i < searchPath.edges.length; i++) {
    const edge = searchPath.edges[i];
    const fromState = searchPath.states[i];
    const toState = searchPath.states[i + 1];

    if (edge.kind === 'ride') {
      const line = LINE_MAP.get(edge.toLineUid)!;
      const lastSeg = segments[segments.length - 1];
      if (lastSeg && lastSeg.lineUid === edge.toLineUid && !lastSeg.transferAfter) {
        lastSeg.toStation = toState.station;
        lastSeg.stopsCount += 1;
        lastSeg.stations.push(toState.station);
        if (line.isLoop && lastSeg.stopsCount === 1) {
          lastSeg.directionTerminus = edge.directionTerminus ?? lastSeg.directionTerminus;
        }
      } else {
        segments.push({
          lineUid: line.uid,
          lineId: line.id,
          lineName: line.name,
          lineColor: line.color,
          isLoop: line.isLoop,
          fromStation: fromState.station,
          toStation: toState.station,
          directionTerminus: edge.directionTerminus ?? toState.station,
          stopsCount: 1,
          stations: [fromState.station, toState.station],
        });
      }
    } else if (edge.kind === 'transfer') {
      const prevSeg = segments[segments.length - 1];
      const nextLine = LINE_MAP.get(edge.toLineUid)!;
      if (prevSeg) {
        prevSeg.transferAfter = {
          atStation: fromState.station,
          toStation: toState.station !== fromState.station ? toState.station : undefined,
          toLineUid: nextLine.uid,
          toLineId: nextLine.id,
          toLineName: nextLine.name,
          toLineColor: nextLine.color,
          transferType: edge.transferType ?? 'in_station',
          note: edge.transferNote ?? '站內轉乘',
        };
      }
    }
  }

  for (const seg of segments) {
    if (seg.isLoop && seg.stations.length >= 2) {
      const line = LINE_MAP.get(seg.lineUid);
      if (line) {
        const idx0 = line.stations.indexOf(seg.stations[0]);
        const idx1 = line.stations.indexOf(seg.stations[1]);
        const n = line.stations.length;
        const isClockwise = (idx0 + 1) % n === idx1;
        seg.directionTerminus = `${isClockwise ? '順時針環線' : '逆時針環線'}（經 ${seg.stations[1]} 往 ${seg.toStation}）`;
      }
    }
  }

  const totalStops = segments.reduce((sum, s) => sum + s.stopsCount, 0);
  const transferCount = Math.max(0, segments.length - 1);
  const estimatedMinutes = totalStops * 2.5 + transferCount * 4;
  const signature = segments
    .map((s) => `${s.lineUid}:${s.stations.join('>')}`)
    .join('|');

  return {
    id: `route-${index}-${signature}`,
    label,
    totalStops,
    transferCount,
    estimatedMinutes,
    segments,
    signature,
  };
}

export function findMetroRoutes(
  startStation: string,
  endStation: string,
  preference: RoutePreference
): PlannedRoute[] {
  if (!startStation || !endStation || startStation === endStation) {
    return [];
  }

  const primaryRaw = runDijkstra(startStation, endStation, preference);
  if (!primaryRaw) return [];

  const primary = convertToPlannedRoute(primaryRaw, '推薦路線', 0);
  const results: PlannedRoute[] = [primary];
  const seenSignatures = new Set<string>([primary.signature]);

  const altPref: RoutePreference =
    preference === 'fewest-transfers' ? 'shortest-stops' : 'fewest-transfers';
  const alt1Raw = runDijkstra(startStation, endStation, altPref);
  if (alt1Raw) {
    const alt1 = convertToPlannedRoute(alt1Raw, '備選路線', 1);
    if (!seenSignatures.has(alt1.signature) && alt1.segments.length > 0) {
      seenSignatures.add(alt1.signature);
      results.push(alt1);
    }
  }

  for (const seg of primary.segments) {
    if (results.length >= 3) break;
    const altRaw = runDijkstra(
      startStation,
      endStation,
      preference,
      new Set([seg.lineUid])
    );
    if (altRaw) {
      const alt = convertToPlannedRoute(altRaw, '備選路線', results.length);
      if (
        !seenSignatures.has(alt.signature) &&
        alt.segments.length > 0 &&
        alt.totalStops <= primary.totalStops + 8 &&
        alt.transferCount <= primary.transferCount + 2
      ) {
        seenSignatures.add(alt.signature);
        results.push(alt);
      }
    }
  }

  if (results.length < 2) {
    for (const seg of primary.segments) {
      if (!seg.transferAfter) continue;
      const altRaw = runDijkstra(
        startStation,
        endStation,
        preference,
        new Set(),
        new Set([seg.transferAfter.atStation])
      );
      if (altRaw) {
        const alt = convertToPlannedRoute(altRaw, '備選路線', results.length);
        if (
          !seenSignatures.has(alt.signature) &&
          alt.segments.length > 0 &&
          alt.totalStops <= primary.totalStops + 8
        ) {
          seenSignatures.add(alt.signature);
          results.push(alt);
          break;
        }
      }
    }
  }

  return results;
}
