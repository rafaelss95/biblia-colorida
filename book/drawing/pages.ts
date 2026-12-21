import type { Drawing } from '#drawing/kit/drawing';
import type { PageText } from '#drawing/kit/save-drawing';
import { renderDrawing } from '#drawing/kit/render';
import { Version } from '#drawing/kit/version';
import { drawBonusCertificate } from '#drawing/scenes/bonus-certificate';
import { drawBonusOwner } from '#drawing/scenes/bonus-owner';
import { drawLili } from '#drawing/scenes/lili';

export const bookPages = [
  scene('bonus-owner', () => drawBonusOwner()),
  scene('bonus-certificate', () => drawBonusCertificate()),
  scene('lili', () => drawLili()),
] as const;

function scene(name: string, draw: () => Drawing): BookPage {
  return {
    name,
    render: () => {
      const drawing = draw();
      return {
        color: renderDrawing(drawing, Version.COLOR),
        line: renderDrawing(drawing, Version.LINE),
      };
    },
  };
}

export type BookPage = { name: string; render: () => PageText };
