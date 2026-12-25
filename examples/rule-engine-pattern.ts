interface Flight {
  windKn: number; visibilityKm: number; fuelL: number;
  loadKg: number; daylightMin: number; pilotRestH: number;
}

interface Rule {
  name: string;
  test(flight: Flight): boolean;
}

// Each rule is its own object and owns one criterion.
const wind: Rule = { name: "Wind ≤ 10 kn", test: (f) => f.windKn <= 10 };
const visibility: Rule = { name: "Visibility ≥ 5 km", test: (f) => f.visibilityKm >= 5 };
const fuel: Rule = { name: "Fuel ≥ 60 L", test: (f) => f.fuelL >= 60 };
const load: Rule = { name: "Load ≤ 400 kg", test: (f) => f.loadKg <= 400 };
const daylight: Rule = { name: "Daylight ≥ 60 min", test: (f) => f.daylightMin >= 60 };

class LaunchChecker {
  constructor(private readonly rules: readonly Rule[]) {}

  evaluate(flight: Flight) {
    // Every rule runs against the same flight; a failure never stops the rest.
    const results = this.rules.map((rule) => ({ rule: rule.name, passed: rule.test(flight) }));
    return {
      canFly: results.every((r) => r.passed),
      passed: results.filter((r) => r.passed).map((r) => r.rule),
      failed: results.filter((r) => !r.passed).map((r) => r.rule),
    };
  }
}

// Add, remove or reorder rules here; LaunchChecker stays as it is.
const checker = new LaunchChecker([wind, visibility, fuel, load, daylight]);

const report = checker.evaluate({
  windKn: 14, visibilityKm: 8, fuelL: 62, loadKg: 410, daylightMin: 95, pilotRestH: 9,
});
console.log(report.canFly, report.failed); // false ["Wind ≤ 10 kn", "Load ≤ 400 kg"]
