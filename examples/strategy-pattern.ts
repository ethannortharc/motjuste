type Trail = { from: string; to: string; km: number; climb: number; shade: number };

const trails: Trail[] = [
  { from: "Ferry", to: "Lighthouse", km: 3.2, climb: 240, shade: 10 },
  { from: "Ferry", to: "Lighthouse", km: 4.9, climb: 30, shade: 25 },
  { from: "Ferry", to: "Lighthouse", km: 4.4, climb: 70, shade: 85 },
];

const between = (from: string, to: string) =>
  trails.filter((t) => t.from === from && t.to === to);

// The one shape every algorithm must fit
interface RouteStrategy {
  route(from: string, to: string): Trail | undefined;
}

// Each algorithm lives in its own object
const shortest: RouteStrategy = {
  route: (from, to) => between(from, to).sort((a, b) => a.km - b.km)[0],
};
const flattest: RouteStrategy = {
  route: (from, to) => between(from, to).sort((a, b) => a.climb - b.climb)[0],
};
const shadiest: RouteStrategy = {
  route: (from, to) => between(from, to).sort((a, b) => b.shade - a.shade)[0],
};

class Walk {
  constructor(private from: string, private to: string, public strategy: RouteStrategy) {}

  plan() {
    return this.strategy.route(this.from, this.to); // delegates, with no if or switch
  }
}

const walk = new Walk("Ferry", "Lighthouse", shortest);
console.log(walk.plan()?.km); // 3.2
walk.strategy = flattest; // swapped at runtime, Walk is untouched
console.log(walk.plan()?.climb); // 30
walk.strategy = shadiest;
console.log(walk.plan()?.shade); // 85
