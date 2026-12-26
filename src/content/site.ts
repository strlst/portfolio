// Language-neutral facts. Translatable text lives in one file per language (en.ts).

export const NAME = "Norbert Cornelius Tremurici";
export const SITE_URL = "https://strlst.github.io/portfolio/";

export const EMAIL = "noby@tutanota.de";

export const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/norbert-tremurici-3331233b4/" },
  { label: "GitHub", href: "https://github.com/strlst" },
  { label: "GitLab", href: "https://gitlab.com/strlst" },
  { label: "Codeberg", href: "https://codeberg.org/strlst" },
];

export const credits = {
  solid: { label: "Solid 2.0", href: "https://www.solidjs.com" },
  hosting: { label: "GitHub Pages", href: "https://pages.github.com" },
  claude: { label: "Claude", href: "https://claude.com" },
};

export const featured = [
  {
    id: "striv",
    title: "striv",
    href: "https://github.com/strlst/striv",
    tags: ["RISC-V", "VHDL", "Vivado", "GHDL", "FreeRTOS"],
    images: [
      { src: "images/striv-pipeline.svg", width: 1940, height: 1142 },
      { src: "images/freertos-trace.webp", width: 1600, height: 841 },
    ],
  },
  {
    id: "aim",
    title: "AIM",
    href: "https://github.com/strlst/gem5",
    tags: ["C++", "Python", "gem5", "DRAMsim3"],
  },
  {
    id: "raytracer",
    title: "Ray tracer on an FPGA",
    href: "https://gitlab.com/strlst/hwsw_ws2023_maintask",
    tags: ["VHDL", "C++", "Nios II", "Quartus"],
  },
] as const;

// Most relevant first: only the first few are visible before "Show more".
export const more = [
  { id: "bag", title: "Lock-free bag", href: "https://codeberg.org/strlst/amp", tech: "C, OpenMP" },
  { id: "microgpt", title: "microgpt-cpp", href: "https://github.com/strlst/microgpt-cpp", tech: "C++" },
  { id: "digitalDesign", title: "Advanced digital design", href: "https://gitlab.com/strlst/addlu-ws2023", tech: "VHDL, Python" },
  { id: "wireless", title: "Air-quality nodes", href: "https://gitlab.com/strlst/wia_ss2024", tech: "C, Zephyr" },
  { id: "aoc", title: "Advent of Code", href: "https://codeberg.org/strlst/aoc", tech: "Python, Go" },
  { id: "modelChecker", title: "Bounded model checker", href: "https://codeberg.org/strlst/cav", tech: "Python, Z3" },
  { id: "strlstGo", title: "strlst-go", href: "https://codeberg.org/strlst/strlst-go", tech: "Go" },
  { id: "preisler", title: "Preisler", href: "https://github.com/strlst/preisler", tech: "Kotlin, Android" },
  { id: "miriv", title: "MiRiV", href: "https://codeberg.org/strlst/riscv-bt", tech: "VHDL, C" },
  { id: "imdbuddy", title: "imdbuddy", href: "https://github.com/strlst/imdbuddy", tech: "Python, PyTorch" },
  { id: "aibou", title: "aibou", href: "https://github.com/strlst/aibou", tech: "Python, Flask" },
  { id: "ddca", title: "Digital design labs", href: "https://codeberg.org/strlst/ddca-ss2021", tech: "VHDL, C" },
  { id: "cmusRg", title: "cmus-rg", href: "https://codeberg.org/strlst/cmus-rg", tech: "C, SDL2" },
  { id: "blinky", title: "blinky", href: "https://codeberg.org/strlst/blinky", tech: "VHDL, Tcl" },
  { id: "aof", title: "Advent of FPGA", href: "https://codeberg.org/strlst/aof", tech: "SystemVerilog" },
  { id: "spngfx", title: "spngfx", href: "https://codeberg.org/strlst/spngfx", tech: "C" },
  { id: "perapera", title: "perapera", href: "https://github.com/strlst/perapera", tech: "TypeScript, React" },
  { id: "blocky", title: "blocky", href: "https://codeberg.org/strlst/blocky", tech: "C++" },
] as const;

export type FeaturedId = (typeof featured)[number]["id"];
export type MoreId = (typeof more)[number]["id"];
