type Group = "crew" | "islanders" | "everyone";
type User = { name: string; group: Group };
type Rules = Record<string, Partial<Record<Group, boolean>>>;

class Flags {
  private rules: Rules = {};

  constructor(private readonly url: string) {}

  // The state lives in the flag service: { "deck-map": { "crew": true, "everyone": false } }
  async refresh(): Promise<void> {
    const res = await fetch(this.url);
    if (!res.ok) throw new Error(`Flag service answered ${res.status}`);
    this.rules = (await res.json()) as Rules;
  }

  // Decided per group; an unknown flag counts as off
  on(flag: string, user: User): boolean {
    return this.rules[flag]?.[user.group] ?? false;
  }
}

const flags = new Flags(process.env.FLAGS_URL ?? "http://localhost:4000/flags");
await flags.refresh();

// A flip in the service reaches the running app within 5 seconds, with no new build
setInterval(() => flags.refresh().catch(console.error), 5_000);

const deckMap = () => "<skerry-deck-map></skerry-deck-map>";
const seatList = () => "<skerry-seat-list></skerry-seat-list>";

export function seatPage(user: User): string {
  // Both versions are shipped; the flag picks one on every request
  if (flags.on("deck-map", user)) return deckMap();
  return seatList();
}
