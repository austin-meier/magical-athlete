const randomInt = (lower: number, upper: number) =>
  Math.floor(lower + Math.random() * (upper + 1 - lower));

const createDice =
  (sides: number = 6) =>
  () =>
    randomInt(1, sides);
const d6 = createDice(6);

type Player = {
  name: string;
  roll: () => number;
};

const range = (start: number, end?: number): number[] => {
  const [lo, hi] = end === undefined ? [0, start] : [start, end];
  return Array.from({ length: Math.max(0, hi - lo) }, (_, idx) => lo + idx);
};

const randomPlayers = (n: number): Player[] => {
  return range(n).map((idx) => ({ name: idx.toString(), roll: d6 }));
};

type Tile = {
  onEnter: (player: Player) => void;
  onExit: (player: Player) => void;
};

const createTile = (idx: number): Tile => {
  return {
    onEnter: (player) => console.log(`Player entered ${idx}`),
    onExit: (player) => console.log(`Player exited ${idx}`),
  };
};

type CreateMapProps = {
  size?: number;
};
const createMap = ({ size = 20 }: CreateMapProps = {}): Tile[] => {
  return range(size).map((idx) => createTile(idx));
};

const run = () => {
  const map = createMap();
  console.log(map);
  const players = randomPlayers(5);
  players.forEach((player) =>
    console.log(`${player.name} rolled a ${player.roll()}`),
  );
};

run();
