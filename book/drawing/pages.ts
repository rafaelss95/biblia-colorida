import type { Drawing } from '#drawing/kit/drawing';
import type { PageText } from '#drawing/kit/save-drawing';
import { renderDrawing } from '#drawing/kit/render';
import { Version } from '#drawing/kit/version';
import { drawAbrahamStars } from '#drawing/scenes/abraham-stars';
import { drawAnnunciation } from '#drawing/scenes/annunciation';
import { drawBabyMoses } from '#drawing/scenes/baby-moses';
import { drawBirdsOfTheAir } from '#drawing/scenes/birds-of-the-air';
import { drawBonusCertificate } from '#drawing/scenes/bonus-certificate';
import { drawBonusOwner } from '#drawing/scenes/bonus-owner';
import { drawBoyJesusTemple } from '#drawing/scenes/boy-jesus-temple';
import { drawBurningBush } from '#drawing/scenes/burning-bush';
import { drawCalmingStorm } from '#drawing/scenes/calming-storm';
import { drawCreation } from '#drawing/scenes/creation';
import { drawDanielLions } from '#drawing/scenes/daniel-lions';
import { drawDavidGoliath } from '#drawing/scenes/david-goliath';
import { drawDavidHarp } from '#drawing/scenes/david-harp';
import { drawDorcas } from '#drawing/scenes/dorcas';
import { drawElijahRavens } from '#drawing/scenes/elijah-ravens';
import { drawEmptyTomb } from '#drawing/scenes/empty-tomb';
import { drawFishersOfPeople } from '#drawing/scenes/fishers-of-people';
import { drawFriendsRoof } from '#drawing/scenes/friends-roof';
import { drawGardenOfEden } from '#drawing/scenes/garden-of-eden';
import { drawGoodSamaritan } from '#drawing/scenes/good-samaritan';
import { drawHouseOnRock } from '#drawing/scenes/house-on-rock';
import { drawJacobsLadder } from '#drawing/scenes/jacobs-ladder';
import { drawJerichoWalls } from '#drawing/scenes/jericho-walls';
import { drawJesusBaptism } from '#drawing/scenes/jesus-baptism';
import { drawJesusBirth } from '#drawing/scenes/jesus-birth';
import { drawJesusChildren } from '#drawing/scenes/jesus-children';
import { drawJonahFish } from '#drawing/scenes/jonah-fish';
import { drawJosephsCoat } from '#drawing/scenes/josephs-coat';
import { drawLawTablets } from '#drawing/scenes/law-tablets';
import { drawLili } from '#drawing/scenes/lili';
import { drawLoavesAndFish } from '#drawing/scenes/loaves-and-fish';
import { drawLostSheep } from '#drawing/scenes/lost-sheep';
import { drawManna } from '#drawing/scenes/manna';
import { drawNoahsArk } from '#drawing/scenes/noahs-ark';
import { drawPalmSunday } from '#drawing/scenes/palm-sunday';
import { drawPentecost } from '#drawing/scenes/pentecost';
import { drawQueenEsther } from '#drawing/scenes/queen-esther';
import { drawRainbowPromise } from '#drawing/scenes/rainbow-promise';
import { drawRebekahWell } from '#drawing/scenes/rebekah-well';
import { drawRedSea } from '#drawing/scenes/red-sea';
import { drawReturningSon } from '#drawing/scenes/returning-son';
import { drawRuthNaomi } from '#drawing/scenes/ruth-naomi';
import { drawSamuelListens } from '#drawing/scenes/samuel-listens';
import { drawShepherdDavid } from '#drawing/scenes/shepherd-david';
import { drawShepherdsAngels } from '#drawing/scenes/shepherds-angels';
import { drawSower } from '#drawing/scenes/sower';
import { drawTenLepers } from '#drawing/scenes/ten-lepers';
import { drawWalkingOnWater } from '#drawing/scenes/walking-on-water';
import { drawWiseMen } from '#drawing/scenes/wise-men';
import { drawWolfAndLamb } from '#drawing/scenes/wolf-and-lamb';
import { drawZacchaeus } from '#drawing/scenes/zacchaeus';

export const bookPages = [
  scene('creation', () => drawCreation()),
  scene('garden-of-eden', () => drawGardenOfEden()),
  scene('noahs-ark', () => drawNoahsArk()),
  scene('rainbow-promise', () => drawRainbowPromise()),
  scene('abraham-stars', () => drawAbrahamStars()),
  scene('rebekah-well', () => drawRebekahWell()),
  scene('jacobs-ladder', () => drawJacobsLadder()),
  scene('josephs-coat', () => drawJosephsCoat()),
  scene('baby-moses', () => drawBabyMoses()),
  scene('burning-bush', () => drawBurningBush()),
  scene('red-sea', () => drawRedSea()),
  scene('manna', () => drawManna()),
  scene('law-tablets', () => drawLawTablets()),
  scene('jericho-walls', () => drawJerichoWalls()),
  scene('ruth-naomi', () => drawRuthNaomi()),
  scene('samuel-listens', () => drawSamuelListens()),
  scene('shepherd-david', () => drawShepherdDavid()),
  scene('david-goliath', () => drawDavidGoliath()),
  scene('david-harp', () => drawDavidHarp()),
  scene('elijah-ravens', () => drawElijahRavens()),
  scene('queen-esther', () => drawQueenEsther()),
  scene('daniel-lions', () => drawDanielLions()),
  scene('jonah-fish', () => drawJonahFish()),
  scene('wolf-and-lamb', () => drawWolfAndLamb()),
  scene('annunciation', () => drawAnnunciation()),
  scene('jesus-birth', () => drawJesusBirth()),
  scene('shepherds-angels', () => drawShepherdsAngels()),
  scene('wise-men', () => drawWiseMen()),
  scene('boy-jesus-temple', () => drawBoyJesusTemple()),
  scene('jesus-baptism', () => drawJesusBaptism()),
  scene('fishers-of-people', () => drawFishersOfPeople()),
  scene('birds-of-the-air', () => drawBirdsOfTheAir()),
  scene('house-on-rock', () => drawHouseOnRock()),
  scene('sower', () => drawSower()),
  scene('loaves-and-fish', () => drawLoavesAndFish()),
  scene('calming-storm', () => drawCalmingStorm()),
  scene('walking-on-water', () => drawWalkingOnWater()),
  scene('friends-roof', () => drawFriendsRoof()),
  scene('good-samaritan', () => drawGoodSamaritan()),
  scene('lost-sheep', () => drawLostSheep()),
  scene('returning-son', () => drawReturningSon()),
  scene('ten-lepers', () => drawTenLepers()),
  scene('jesus-children', () => drawJesusChildren()),
  scene('zacchaeus', () => drawZacchaeus()),
  scene('palm-sunday', () => drawPalmSunday()),
  scene('empty-tomb', () => drawEmptyTomb()),
  scene('pentecost', () => drawPentecost()),
  scene('dorcas', () => drawDorcas()),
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
