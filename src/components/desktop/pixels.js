function painter(canvas, seed) {
  const c = canvas.getContext("2d");
  function rnd(n) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return Math.floor((seed / 4294967296) * n);
  }
  function box(x, y, w, h, color) {
    c.fillStyle = color;
    c.fillRect(Math.floor(x), Math.floor(y), w, h);
  }
  function star(x, y, k, color) {
    box(x - k, y, 2 * k + 1, 1, color);
    box(x, y - k, 1, 2 * k + 1, color);
  }
  function cloud(x, y, w, h, color) {
    for (let a = 0; a < w; a += 2) {
      const t = a / w,
        top =
          Math.round(
            h *
              Math.max(
                0,
                Math.sin(t * Math.PI) *
                  (0.72 + 0.22 * Math.sin(16 * t) + 0.1 * Math.cos(39 * t)),
              ),
          ) + 1;
      box(x + a, y - top, 2, top, color);
    }
  }
  return { rnd, box, star, cloud };
}
export function wallpaper(sky, theme) {
  const w = (sky.width = Math.ceil(innerWidth / 3)),
    h = (sky.height = Math.ceil(innerHeight / 3));
  const { rnd, box, star, cloud } = painter(sky, 444);
  const pal = [
    ["#534eae", "#9186df", "#c1a9fb", "#e0c9ff"],
    ["#192043", "#473977", "#7357a4", "#a877b8"],
    ["#357d94", "#72bdce", "#9ed8d9", "#d1efde"],
  ][theme];
  let g = sky.getContext("2d").createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, pal[0]);
  g.addColorStop(1, pal[1]);
  box(0, 0, w, h, g);
  for (let i = 0; i < (w * h) / 470; i++)
    star(
      rnd(w),
      rnd(h),
      i % 17 === 0 ? 2 : i % 8 === 0 ? 1 : 0,
      i % 3 ? "#ffffff92" : "#ffefaa",
    );
  for (let j = 0; j < 2; j++)
    for (let x = -70; x < w; x += 16 + rnd(20))
      cloud(
        x,
        h - 5,
        75 + rnd(70),
        Math.floor(h * (0.14 + rnd(20) / 100) * (1 - j * 0.37)),
        pal[2 + j],
      );
}
export function sunset(canvas) {
  const { rnd, box, star, cloud } = painter(canvas, 213);
  const g = canvas.getContext("2d").createLinearGradient(0, 0, 0, 173);
  ["#3f3994", "#8c5ccc", "#de79ca", "#ff9c94", "#ffce85"].forEach((v, i) =>
    g.addColorStop(i / 4, v),
  );
  box(0, 0, 240, 240, g);
  for (let i = 0; i < 110; i++)
    star(rnd(240), rnd(85), i % 11 ? 0 : 1, "#ffe6ca");
  for (let y = -41; y <= 41; y++) {
    const r = Math.round(Math.sqrt(1681 - y * y));
    if (y > 10 && y % 6 < 1 + Math.floor((y - 10) / 12)) continue;
    box(139 - r, 104 + y, 2 * r + 1, 1, y < 0 ? "#fff5b4" : "#ffe89b");
  }
  for (const [x, y, w, h] of [
    [-18, 60, 93, 12],
    [39, 77, 57, 6],
    [165, 51, 92, 12],
    [184, 89, 92, 8],
    [-15, 109, 105, 9],
    [154, 119, 87, 5],
    [11, 126, 120, 5],
  ]) {
    cloud(x, y, w, h, "#f69abb");
    box(x - 5, y, w + 8, 1, "#ffb6ad");
    box(x + 9, y + 3, Math.floor(w * 0.5), 1, "#ffc2a5");
  }
  const ink = "#221c43";
  for (let l = 0; l < 3; l++) {
    let shade = ["#b064a8", "#78498e", "#49346f"][l];
    for (let x = -4; x < 240;) {
      let w = 8 + rnd(15),
        y = 135 + l * 17 + rnd(26) - Math.floor(Math.abs(x - 135) * 0.14);
      box(x, y, w, 110, shade);
      if (rnd(3)) box(x + 3, y - 4, w - 6, 5, shade);
      if (rnd(3) === 0) box(x + 4, y - 12, 1, 12, shade);
      for (let a = x + 2; a < x + w - 2; a += 4)
        for (let b = y + 4; b < 212; b += 6)
          if (!rnd(3)) box(a, b, 2, 3, rnd(2) ? "#ffb778" : "#ee85aa");
      x += w + 1;
    }
  }
  // Power lines and a rooftop aerial
  for (let x = 0; x < 240; x++)
    for (let k = 0; k < 2; k++)
      box(x, 42 + k * 9 + x * 0.31 + 22 * Math.sin(x * 0.016), 1, 1, ink);
  box(28, 43, 4, 178, ink);
  box(15, 51, 31, 3, ink);
  box(18, 60, 25, 2, ink);
  for (let x of [18, 27, 40]) box(x, 46, 2, 6, ink);
  box(211, 89, 3, 135, ink);
  box(202, 96, 22, 2, ink);
  box(206, 92, 2, 6, ink);
  box(218, 92, 2, 6, ink);
  box(0, 204, 240, 36, ink);
  box(0, 203, 240, 2, "#ee8aa2");
  box(0, 209, 240, 2, "#443369");
  // Cat silhouette
  const cat = [
    "#          #",
    "##        ##",
    "###      ###",
    "############",
    "############",
    "############",
    " ########## ",
    "  ########  ",
    "  ########  ",
    " ########## ",
    " ###########",
    "############",
    "############",
    "############",
    "############",
    " ########## ",
  ];
  cat.forEach((line, y) =>
    [...line].forEach((v, x) => {
      if (v === "#") box(142 + x * 3, 157 + y * 3, 3, 3, ink);
    }),
  );
  box(148, 199, 26, 6, ink);
  for (let i = 0; i < 38; i++)
    box(
      170 + i,
      196 + Math.round(4 * Math.sin(i * 0.14)) - Math.max(0, i - 31),
      5,
      6,
      ink,
    );
  box(145, 172, 2, 3, "#ffc580");
  box(154, 172, 2, 3, "#ffc580");
  for (let i = 0; i < 40; i++)
    box(rnd(235), 214 + rnd(25), 3 + rnd(10), 2, "#322953");
}
