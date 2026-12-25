interface HarbourSettings {
  gate_closes_before_sailing: number; // minutes
  wind_limit: number;
}

class SettingsClient {
  private etag = "";
  private current?: HarbourSettings;

  constructor(private readonly url: string) {}

  async refresh(): Promise<void> {
    // Read from the shared store; 304 means our cached copy is still right.
    const res = await fetch(this.url, { headers: { "If-None-Match": this.etag } });
    if (res.status === 304) return;
    if (!res.ok) throw new Error(`Settings store answered ${res.status}`);
    this.current = (await res.json()) as HarbourSettings;
    this.etag = res.headers.get("ETag") ?? "";
  }

  get<K extends keyof HarbourSettings>(key: K): HarbourSettings[K] {
    if (!this.current) throw new Error("Settings not loaded yet");
    return this.current[key];
  }
}

// The build ships with the store's address only, never with the values.
const settings = new SettingsClient(process.env.SETTINGS_URL!);
await settings.refresh();

// A change in the store reaches this running app without a redeploy.
setInterval(() => settings.refresh().catch(console.warn), 30_000);

export function gateClosesAt(sailing: Date): Date {
  const minutes = settings.get("gate_closes_before_sailing");
  return new Date(sailing.getTime() - minutes * 60_000);
}
