interface Cup { readonly rim: string }
interface Pot { pourInto(cup: Cup): string }
interface Plate { serve(food: string): string }

// One creation method per product, each returning an interface.
interface TableKit {
  pot(): Pot;
  cup(): Cup;
  plate(): Plate;
}

// Each concrete kit makes one complete, matching family.
class PorcelainKit implements TableKit {
  cup(): Cup { return { rim: "cobalt" }; }
  pot(): Pot { return { pourInto: (cup) => `loose-leaf tea, ${cup.rim} rim` }; }
  plate(): Plate { return { serve: (food) => `${food} on painted porcelain` }; }
}

class EnamelKit implements TableKit {
  cup(): Cup { return { rim: "cream" }; }
  pot(): Pot { return { pourInto: (cup) => `campfire tea, ${cup.rim} rim` }; }
  plate(): Plate { return { serve: (food) => `${food} on speckled enamel` }; }
}

// The client knows only the interfaces, never a concrete kit.
function layTable(kit: TableKit): string[] {
  const cup = kit.cup();
  return [kit.pot().pourInto(cup), kit.plate().serve("shortbread")];
}

// Swapping the kit swaps the whole family; layTable stays as it is.
console.log(layTable(new PorcelainKit()));
console.log(layTable(new EnamelKit()));
