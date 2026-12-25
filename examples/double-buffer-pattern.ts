const W = 32, H = 20;
enum Color { Night, Sea, Tower, Beam }

class HarbourDisplay {
  private front = new Uint8Array(W * H); // memory A: the one on show
  private back = new Uint8Array(W * H); // memory B: the one being drawn

  // The screen can only ever read the finished picture.
  get picture(): ArrayLike<number> {
    return this.front;
  }

  render(draw: (pixels: Uint8Array) => void): void {
    this.back.fill(Color.Night);
    draw(this.back); // every write goes to the hidden memory
    [this.front, this.back] = [this.back, this.front]; // swap only when done
  }
}

function drawHarbour(pixels: Uint8Array, beam: "left" | "right"): void {
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const lit = y < 8 && (beam === "left" ? x < 14 : x >= 18);
      if (y >= 15) pixels[y * W + x] = Color.Sea;
      else if (x >= 14 && x < 18) pixels[y * W + x] = Color.Tower;
      else if (lit) pixels[y * W + x] = Color.Beam;
    }
  }
}

const display = new HarbourDisplay();
display.render((pixels) => drawHarbour(pixels, "left"));
display.render((pixels) => drawHarbour(pixels, "right"));
