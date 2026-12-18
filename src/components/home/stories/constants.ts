/**
 * The {@link STORY_WALL} constant
 * @description The photo walls from the boards: two, three and four columns of tall and short tiles that all end on one line
 */
export const STORY_WALL = {
  TWO: {
    columns: 2,
    rows: "170fr 60fr 170fr",
    ratio: "358 / 420",
    areas: ["1 / 1 / 3 / 2", "3 / 1 / 4 / 2", "1 / 2 / 2 / 3", "2 / 2 / 4 / 3"],
  },
  THREE: {
    columns: 3,
    rows: "180fr 60fr 40fr 180fr",
    ratio: "754 / 496",
    areas: [
      "1 / 1 / 4 / 2",
      "4 / 1 / 5 / 2",
      "1 / 2 / 2 / 3",
      "2 / 2 / 5 / 3",
      "1 / 3 / 3 / 4",
      "3 / 3 / 5 / 4",
    ],
  },
  FOUR: {
    columns: 4,
    rows: "200fr 36fr 104fr 196fr",
    ratio: "1296 / 608",
    areas: [
      "1 / 1 / 4 / 2",
      "4 / 1 / 5 / 2",
      "1 / 2 / 2 / 3",
      "2 / 2 / 5 / 3",
      "1 / 3 / 5 / 4",
      "1 / 4 / 3 / 5",
      "3 / 4 / 5 / 5",
    ],
  },
} as const;

/**
 * The {@link STORY_LAYOUT} constant
 * @description How Life at AMIR shows its stories: one with its words, a pair, or the photo wall
 */
export const STORY_LAYOUT = {
  ONE: "one",
  PAIR: "pair",
  WALL: "wall",
} as const;

/**
 * The {@link STORY_CSS} constant
 * @description The custom properties the photo wall's grid and tiles read, per screen size
 */
export const STORY_CSS = {
  HIDDEN: "none",
  SHOWN: "block",
  SIZES: ["sm", "md", "lg"],
} as const;

/**
 * The {@link STORY_ROW_MIN} constant
 * @description How many stories the phone needs before it shows them as a swipe row; fewer keep their own layout
 */
export const STORY_ROW_MIN = 3;

/**
 * The {@link STORY_LABEL_SEPARATOR} constant
 * @description What sits between STORY and its date in a story's label
 */
export const STORY_LABEL_SEPARATOR = " · ";

/**
 * The {@link STORY_PHOTO_RATIO} constant
 * @description The width over height a story photo is assumed to have, a landscape camera photo, when its frame asks how wide to draw it
 */
export const STORY_PHOTO_RATIO = 1.5;

/**
 * The {@link STORY_SIZES_MEDIA} constant
 * @description The media conditions of a photo wall tile's sizes, per screen size from phone to desktop
 */
export const STORY_SIZES_MEDIA = ["", "(min-width: 700px) ", "(min-width: 1180px) "] as const;

/**
 * The {@link STORY_RAIL_PHOTO_SIZES} constant
 * @description How wide a phone story card's photo is drawn: the card is 248 high, so a landscape photo covers it at 372
 */
export const STORY_RAIL_PHOTO_SIZES = "372px";

/**
 * The {@link STORY_TILE_PHOTO_SIZES} constant
 * @description How wide a lone or paired story tile's photo is drawn: the tile is 360 high, 420 on desktop, so a landscape photo covers it at 540 and 630, or the column's width when that is wider
 */
export const STORY_TILE_PHOTO_SIZES = "(min-width: 1180px) max(630px, 50vw), max(540px, 50vw)";
