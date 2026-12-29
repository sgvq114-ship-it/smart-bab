import walnut from "@/assets/color-walnut.webp.asset.json";
import mocha from "@/assets/color-mocha.webp.asset.json";
import royal from "@/assets/color-royal.webp.asset.json";
import rose from "@/assets/color-rose.webp.asset.json";
import beige from "@/assets/color-beige.webp.asset.json";
import sand from "@/assets/color-sand.webp.asset.json";
import silver from "@/assets/color-silver.webp.asset.json";
import smoke from "@/assets/color-smoke.webp.asset.json";
import rustic from "@/assets/color-rustic.webp.asset.json";
import gold from "@/assets/door-gold.webp.asset.json";
import mq12 from "@/assets/door-mq12.webp.asset.json";
import mq31 from "@/assets/door-mq31.webp.asset.json";
import mq310 from "@/assets/door-mq310.webp.asset.json";
import mq39 from "@/assets/door-mq39.webp.asset.json";
import ms13 from "@/assets/door-ms13.webp.asset.json";
import sec from "@/assets/door-sec.webp.asset.json";
import white from "@/assets/door-white.webp.asset.json";

export type DoorDesign =
  "panels" | "beads" | "flat" | "diagonal" | "armoured" | "goldLines" | "goldVertical";
export type Metal = "silver" | "black" | "gold";

export interface Door {
  id: string;
  name: string;
  /** Latin model codes read left to right inside Arabic text. */
  isCode: boolean;
  category: "داخلي WPC" | "خارجي مصفح";
  finish: string;
  description: string;
  image: string;
  /** Wood tones used to paint the 3D surface. */
  wood: { base: string; grain: string; strength: number };
  metal: Metal;
  design: DoorDesign;
  transom: boolean;
}

export const doors: [Door, ...Door[]] = [
  {
    id: "walnut",
    name: "جوزي",
    isCode: false,
    category: "داخلي WPC",
    finish: "جوزي",
    description: "جوز دافئ بتعريق طولي ناعم وحلق مدرّج.",
    image: walnut.url,
    wood: { base: "#7a4e31", grain: "#43240f", strength: 0.5 },
    metal: "gold",
    design: "flat",
    transom: false,
  },
  {
    id: "mocha",
    name: "موكا",
    isCode: false,
    category: "داخلي WPC",
    finish: "موكا",
    description: "خطان ذهبيان بالطول على سطح هادئ.",
    image: mocha.url,
    wood: { base: "#866853", grain: "#5d4433", strength: 0.35 },
    metal: "gold",
    design: "goldVertical",
    transom: false,
  },
  {
    id: "royal",
    name: "جوز ملكي",
    isCode: false,
    category: "داخلي WPC",
    finish: "جوز ملكي",
    description: "تعريق غني، حشوتان بارزتان، ولوح علوي.",
    image: royal.url,
    wood: { base: "#6d432a", grain: "#2c140a", strength: 0.7 },
    metal: "gold",
    design: "panels",
    transom: true,
  },
  {
    id: "rose",
    name: "بلوط وردي",
    isCode: false,
    category: "داخلي WPC",
    finish: "بلوط وردي",
    description: "بلوط فاتح بلمسة وردية وعروق واضحة.",
    image: rose.url,
    wood: { base: "#b18a72", grain: "#6f4c3b", strength: 0.5 },
    metal: "gold",
    design: "flat",
    transom: false,
  },
  {
    id: "beige",
    name: "بيج",
    isCode: false,
    category: "داخلي WPC",
    finish: "بيج",
    description: "لون فاتح مريح ومقبض أسود مطفي.",
    image: beige.url,
    wood: { base: "#b9afa2", grain: "#91867a", strength: 0.3 },
    metal: "black",
    design: "flat",
    transom: false,
  },
  {
    id: "sand",
    name: "رملي",
    isCode: false,
    category: "داخلي WPC",
    finish: "رملي",
    description: "بلوط رملي بعروق داكنة ومقبض أسود.",
    image: sand.url,
    wood: { base: "#978a7b", grain: "#5a5048", strength: 0.5 },
    metal: "black",
    design: "flat",
    transom: false,
  },
  {
    id: "silver",
    name: "رمادي فضي",
    isCode: false,
    category: "داخلي WPC",
    finish: "رمادي فضي",
    description: "خطوط ذهبية بالعرض ولوح علوي طويل.",
    image: silver.url,
    wood: { base: "#96918a", grain: "#5c5751", strength: 0.45 },
    metal: "gold",
    design: "goldLines",
    transom: true,
  },
  {
    id: "smoke",
    name: "رمادي دخاني",
    isCode: false,
    category: "داخلي WPC",
    finish: "رمادي دخاني",
    description: "رمادي مائل للأزرق مع مقبض ذهبي.",
    image: smoke.url,
    wood: { base: "#78767b", grain: "#48464c", strength: 0.5 },
    metal: "gold",
    design: "flat",
    transom: false,
  },
  {
    id: "rustic",
    name: "بني معتّق",
    isCode: false,
    category: "داخلي WPC",
    finish: "بني معتّق",
    description: "خشب داكن بعقد طبيعية وطابع قديم.",
    image: rustic.url,
    wood: { base: "#59442f", grain: "#22150c", strength: 0.7 },
    metal: "gold",
    design: "flat",
    transom: false,
  },
  {
    id: "mq-31-0",
    name: "MQ-31-0",
    isCode: true,
    category: "داخلي WPC",
    finish: "ماهوجني محمر",
    description: "حشوتان بارزتان بإطار كلاسيكي.",
    image: mq310.url,
    wood: { base: "#5e2a1e", grain: "#2c0f0a", strength: 0.5 },
    metal: "silver",
    design: "panels",
    transom: false,
  },
  {
    id: "mq-39",
    name: "MQ-39",
    isCode: true,
    category: "داخلي WPC",
    finish: "رمادي فاتح",
    description: "خطوط طولية ناعمة داخل إطار مستوٍ.",
    image: mq39.url,
    wood: { base: "#98928a", grain: "#645e57", strength: 0.4 },
    metal: "silver",
    design: "beads",
    transom: false,
  },
  {
    id: "ms-13",
    name: "MS-13",
    isCode: true,
    category: "داخلي WPC",
    finish: "بني فحمي",
    description: "خطوط معدنية مائلة ولوح علوي بنفس اللون.",
    image: ms13.url,
    wood: { base: "#372b27", grain: "#15100e", strength: 0.5 },
    metal: "silver",
    design: "diagonal",
    transom: true,
  },
  {
    id: "mq-31",
    name: "MQ-31",
    isCode: true,
    category: "داخلي WPC",
    finish: "جوزي داكن",
    description: "سطح هادئ بإطار غائر ولوح علوي.",
    image: mq31.url,
    wood: { base: "#55301f", grain: "#27120b", strength: 0.5 },
    metal: "silver",
    design: "flat",
    transom: true,
  },
  {
    id: "mq-12",
    name: "MQ-12",
    isCode: true,
    category: "داخلي WPC",
    finish: "فينجي غامق",
    description: "لون عميق وخط إطار رفيع.",
    image: mq12.url,
    wood: { base: "#30211e", grain: "#120a09", strength: 0.5 },
    metal: "silver",
    design: "flat",
    transom: false,
  },
  {
    id: "gold-lines",
    name: "الخطوط الذهبية",
    isCode: false,
    category: "داخلي WPC",
    finish: "بيج رمادي",
    description: "خطوط ذهبية أفقية ومقبض ذهبي.",
    image: gold.url,
    wood: { base: "#a28c78", grain: "#6d5846", strength: 0.4 },
    metal: "gold",
    design: "goldLines",
    transom: true,
  },
  {
    id: "white-classic",
    name: "الأبيض الكلاسيكي",
    isCode: false,
    category: "داخلي WPC",
    finish: "أبيض",
    description: "حشوتان بارزتان ومقبض أسود.",
    image: white.url,
    wood: { base: "#e4e1dc", grain: "#cfcac3", strength: 0.12 },
    metal: "black",
    design: "panels",
    transom: false,
  },
  {
    id: "armoured",
    name: "المصفح الذهبي",
    isCode: false,
    category: "خارجي مصفح",
    finish: "رمادي أنثراسايت",
    description: "باب مدخل مضلّع بشريطين ذهبيين ومقبض طويل.",
    image: sec.url,
    wood: { base: "#3b4045", grain: "#2a2e32", strength: 0.12 },
    metal: "black",
    design: "armoured",
    transom: false,
  },
];

/** Doors sold by colour: the colour is the name. The rest are named models. */
export const colorDoors = doors.filter((door) => door.name === door.finish);
export const modelDoors = doors.filter((door) => door.name !== door.finish);

/** Every colour once, for the quote form and the advisor. */
export const doorColors = [
  ...new Map(doors.map((door) => [door.finish, { name: door.finish, wood: door.wood }])).values(),
];

export function findDoor(id: string | undefined): Door {
  return doors.find((door) => door.id === id) ?? doors[0];
}
