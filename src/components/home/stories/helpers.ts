// Dependencies
import { getDayMonth } from "../../../lib/events/helpers";
import {
  STORY_CSS,
  STORY_LABEL_SEPARATOR,
  STORY_LAYOUT,
  STORY_PHOTO_RATIO,
  STORY_SIZES_MEDIA,
  STORY_WALL,
} from "./constants";

// Types
import type { StoryLayout, StoryWallPattern, StoryWallPlan } from "./types";

/**
 * The {@link getStoryLayout} helper
 * @description Picks how Life at AMIR shows its stories, so a few never look like a broken wall
 * @param {number} count - How many stories there are
 * @returns {StoryLayout} One story with its words, a pair, or the wall
 */
export function getStoryLayout(count: number): StoryLayout {
  // One story gets its words beside the photo
  if (count === 1) {
    return STORY_LAYOUT.ONE;
  }

  // Up to three stories sit side by side
  if (count < STORY_WALL.TWO.areas.length) {
    return STORY_LAYOUT.PAIR;
  }

  // Four or more make the wall
  return STORY_LAYOUT.WALL;
}

/**
 * The {@link pickPattern} helper
 * @description The widest wall a number of stories can fill, among the ones a screen size allows
 * @param {number} count - How many stories there are
 * @param {StoryWallPattern[]} allowed - The walls the screen size allows, widest first
 * @returns {StoryWallPattern} The widest wall the stories fill completely
 */
function pickPattern(count: number, allowed: StoryWallPattern[]): StoryWallPattern {
  return allowed.find((pattern) => count >= pattern.areas.length) ?? STORY_WALL.TWO;
}

/**
 * The {@link sumRows} helper
 * @description Adds up the heights of a run of a wall's rows
 * @param {number[]} rows - The rows' heights, in fractions
 * @returns {number} Their total height
 */
function sumRows(rows: number[]): number {
  return rows.reduce((total, row) => total + row, 0);
}

/**
 * The {@link getTileCoverShare} helper
 * @description How wide a tile's photo is drawn as a share of the wall's width, once it covers the tile's full height
 * @param {StoryWallPattern} pattern - The wall the tile sits in
 * @param {string} area - The tile's grid area: row start, column start, row end, column end
 * @returns {number} The share of the wall's width, from 0 up
 */
function getTileCoverShare(pattern: StoryWallPattern, area: string): number {
  // Read the tile's rows and columns from its grid area
  const [rowStart, columnStart, rowEnd, columnEnd] = area.split("/").map(Number);
  const rows = pattern.rows.split(" ").map((row) => Number.parseFloat(row));

  // The tile's height as a share of the wall's width, through the wall's proportions
  const [ratioWidth, ratioHeight] = pattern.ratio.split("/").map(Number);
  const heightShare =
    (sumRows(rows.slice(rowStart - 1, rowEnd - 1)) / sumRows(rows)) * (ratioHeight / ratioWidth);

  // The photo is as wide as the tile, or wider when it has to cover the tile's height
  return Math.max((columnEnd - columnStart) / pattern.columns, heightShare * STORY_PHOTO_RATIO);
}

/**
 * The {@link getTileSizes} helper
 * @description A photo wall tile's sizes attribute, from its place on each screen size's wall
 * @param {StoryWallPattern[]} patterns - The walls for phone, tablet and desktop
 * @param {number} tile - The tile's position, newest first
 * @returns {string} The sizes, desktop first
 */
function getTileSizes(patterns: StoryWallPattern[], tile: number): string {
  // Each screen size's photo width in viewport widths, or none where the tile is hidden
  const widths = patterns.map((pattern, index) => {
    const area = pattern.areas[tile];
    const share = area ? getTileCoverShare(pattern, area) : 0;
    return `${STORY_SIZES_MEDIA[index]}${Math.ceil(share * 100)}vw`;
  });

  // The browser reads the widest screen's condition first
  return widths.toReversed().join(", ");
}

/**
 * The {@link planStoryWall} helper
 * @description Places the stories on the photo wall for phone, tablet and desktop, hiding the ones a wall has no place for
 * @param {number} count - How many stories there are
 * @returns {StoryWallPlan} The grid's and each tile's custom properties, and each tile's photo sizes
 */
export function planStoryWall(count: number): StoryWallPlan {
  const patterns = [
    pickPattern(count, [STORY_WALL.TWO]),
    pickPattern(count, [STORY_WALL.THREE, STORY_WALL.TWO]),
    pickPattern(count, [STORY_WALL.FOUR, STORY_WALL.THREE, STORY_WALL.TWO]),
  ];

  // The grid's columns, rows and proportions for each screen size
  const grid = patterns
    .map(
      (pattern, index) =>
        `--columns-${STORY_CSS.SIZES[index]}: ${pattern.columns}; --rows-${STORY_CSS.SIZES[index]}: ${pattern.rows}; --ratio-${STORY_CSS.SIZES[index]}: ${pattern.ratio}`,
    )
    .join("; ");

  // Each tile's place for each screen size, or hidden where the wall has none for it
  const tiles = Array.from({ length: count }, (_, tile) =>
    patterns
      .map((pattern, index) => {
        const area = pattern.areas[tile];
        const size = STORY_CSS.SIZES[index];
        return `--area-${size}: ${area ?? "auto"}; --show-${size}: ${area ? STORY_CSS.SHOWN : STORY_CSS.HIDDEN}`;
      })
      .join("; "),
  );

  // Each tile's photo sizes, so a tall tile gets a photo wide enough to cover it
  const sizes = Array.from({ length: count }, (_, tile) => getTileSizes(patterns, tile));

  // The wall, ready to render
  return { grid, tiles, sizes };
}

/**
 * The {@link getStoryLabel} helper
 * @description The small label over a story's title on phone: STORY, then its date when it has one
 * @param {string} label - The word for a story in the page's language
 * @param {Date | undefined} publishedAt - When the story was published
 * @param {string} locale - The page's date locale
 * @returns {string} For example "STORY · 8 November"
 */
export function getStoryLabel(
  label: string,
  publishedAt: Date | undefined,
  locale: string,
): string {
  // Without a date the word stands alone
  if (!publishedAt) {
    return label;
  }

  // With one, the date follows the word
  return `${label}${STORY_LABEL_SEPARATOR}${getDayMonth(publishedAt, locale)}`;
}
