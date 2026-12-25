interface Fragment {
  mount(slot: HTMLElement, props: { crossingId: string }): void | Promise<void>;
}

// Each URL belongs to one service; its team ships a new version behind it at any time.
const fragments: Record<string, string> = {
  sailings: "https://sailings.varnline.example/ui/sailings.js",
  weather: "https://weather.varnline.example/ui/weather.js",
  cabins: "https://cabins.varnline.example/ui/cabins.js",
  fares: "https://fares.varnline.example/ui/fares.js",
};

async function place(name: string, url: string, crossingId: string): Promise<void> {
  const slot = document.querySelector<HTMLElement>(`[data-slot="${name}"]`);
  if (!slot) return;
  try {
    // The browser fetches the piece straight from the service that owns it.
    const fragment: Fragment = await import(/* @vite-ignore */ url);
    // The service's own code renders its part of the page.
    await fragment.mount(slot, { crossingId });
  } catch {
    // One missing piece leaves the other three standing.
    slot.replaceChildren(`${name} is unavailable right now`);
  }
}

// The page is composed here, on the client, from all four at once.
await Promise.all(
  Object.entries(fragments).map(([name, url]) =>
    place(name, url, "varnholm-lysvik-2240"),
  ),
);

export {};
