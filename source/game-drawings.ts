import { DrawingLevel } from '#source/drawing-level';
import { GAME_KEY } from '#source/game-key';
import { slug } from '#source/slug';
import { stories } from '#source/stories';


export const ALL_LEVELS_FILTER = 'all';
export const GAME_PATH = `/jogo/${GAME_KEY}/`;
export const NUMBERED_BOOK_FILE = 'book/delivered/pinte-por-numero.pdf';
export const NUMBERED_BOOK_PATH = `${GAME_PATH}pinte-por-numero.pdf`;
export const gameDrawings = stories.map(({ id, level, title }) => ({ id, level, title }));

export const drawingRoutes = gameDrawings.map(({ id, title }) => ({ id, slug: slug(title) }));

export function drawingLevelOf(text?: string): DrawingLevel | null {
  return Object.values(DrawingLevel).find((level) => level === text) ?? null;
}

export function otherDrawingLevel(level: DrawingLevel): DrawingLevel {
  switch (level) {
    case DrawingLevel.DETAILED:
      return DrawingLevel.SIMPLE;
    case DrawingLevel.SIMPLE:
      return DrawingLevel.DETAILED;
  }
}
