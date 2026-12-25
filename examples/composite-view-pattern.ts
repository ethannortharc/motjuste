interface View { render(): string }

const masthead: View = { render: () => "<header>Orrin Sound</header>" };
const sailings: View = { render: () => "<ol><li>08:10 Hallin</li><li>09:35 Vessa</li></ol>" };
const tide: View = { render: () => "<p>High 10:42</p>" };
const fogNotice: View = { render: () => "<p role='status'>Boats run slowly until noon</p>" };
const berth: View = { render: () => "<h1>Berth 2</h1>" };

type Template = (slot: (name: string) => string) => string;

// A page is itself a View, made of other Views placed by a template.
class Page implements View {
  constructor(private template: Template, private views: Record<string, View | undefined>) {}

  render(): string {
    return this.template((name) => this.views[name]?.render() ?? "");
  }
}

const harbourTemplate: Template = (slot) =>
  `${slot("top")}<main>${slot("main")}</main><aside>${slot("notice")}${slot("side")}</aside>`;
const quayTemplate: Template = (slot) => `<main>${slot("main")}</main>${slot("side")}`;

// The view manager decides which sub-views fill the slots.
function harbourPage(visibilityKm: number): View {
  return new Page(harbourTemplate, {
    top: masthead,
    main: sailings,
    notice: visibilityKm < 1 ? fogNotice : undefined,
    side: tide,
  });
}

// The same tide view, reused in another template.
const quayScreen: View = new Page(quayTemplate, { main: berth, side: tide });

// The client treats a single view and a whole page alike.
const screens: View[] = [tide, harbourPage(0.2), quayScreen];
screens.forEach((view) => console.log(view.render()));
