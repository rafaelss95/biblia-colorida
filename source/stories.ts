import { BibleBook, bibleBooks } from '#source/bible-books';
import { storyCopy, verseReference } from '#source/copy';
import { DrawingLevel } from '#source/drawing-level';

export enum Testament {
  NEW = 'new',
  OLD = 'old',
}

export const testamentNames = {
  [Testament.NEW]: storyCopy.text.newTestament,
  [Testament.OLD]: storyCopy.text.oldTestament,
} as const satisfies Record<Testament, string>;
export const stories = [
  { book: BibleBook.GENESIS, chapterNumber: 1, id: 'creation', level: DrawingLevel.DETAILED, question: storyCopy.text.creationQuestion, testament: Testament.OLD, title: storyCopy.text.creationTitle, verse: storyCopy.text.creationVerse, verseNumber: 1 },
  { book: BibleBook.GENESIS, chapterNumber: 1, id: 'garden-of-eden', level: DrawingLevel.DETAILED, question: storyCopy.text.gardenOfEdenQuestion, testament: Testament.OLD, title: storyCopy.text.gardenOfEdenTitle, verse: storyCopy.text.gardenOfEdenVerse, verseNumber: 31 },
  { book: BibleBook.GENESIS, chapterNumber: 7, id: 'noahs-ark', level: DrawingLevel.DETAILED, question: storyCopy.text.noahsArkQuestion, testament: Testament.OLD, title: storyCopy.text.noahsArkTitle, verse: storyCopy.text.noahsArkVerse, verseNumber: 9 },
  { book: BibleBook.GENESIS, chapterNumber: 9, id: 'rainbow-promise', level: DrawingLevel.SIMPLE, question: storyCopy.text.rainbowPromiseQuestion, testament: Testament.OLD, title: storyCopy.text.rainbowPromiseTitle, verse: storyCopy.text.rainbowPromiseVerse, verseNumber: 13 },
  { book: BibleBook.GENESIS, chapterNumber: 15, id: 'abraham-stars', level: DrawingLevel.SIMPLE, question: storyCopy.text.abrahamStarsQuestion, testament: Testament.OLD, title: storyCopy.text.abrahamStarsTitle, verse: storyCopy.text.abrahamStarsVerse, verseNumber: 5 },
  { book: BibleBook.GENESIS, chapterNumber: 24, id: 'rebekah-well', level: DrawingLevel.DETAILED, question: storyCopy.text.rebekahWellQuestion, testament: Testament.OLD, title: storyCopy.text.rebekahWellTitle, verse: storyCopy.text.rebekahWellVerse, verseNumber: 19 },
  { book: BibleBook.GENESIS, chapterNumber: 28, id: 'jacobs-ladder', level: DrawingLevel.DETAILED, question: storyCopy.text.jacobsLadderQuestion, testament: Testament.OLD, title: storyCopy.text.jacobsLadderTitle, verse: storyCopy.text.jacobsLadderVerse, verseNumber: 15 },
  { book: BibleBook.GENESIS, chapterNumber: 37, id: 'josephs-coat', level: DrawingLevel.SIMPLE, question: storyCopy.text.josephsCoatQuestion, testament: Testament.OLD, title: storyCopy.text.josephsCoatTitle, verse: storyCopy.text.josephsCoatVerse, verseNumber: 3 },
  { book: BibleBook.EXODUS, chapterNumber: 2, id: 'baby-moses', level: DrawingLevel.DETAILED, question: storyCopy.text.babyMosesQuestion, testament: Testament.OLD, title: storyCopy.text.babyMosesTitle, verse: storyCopy.text.babyMosesVerse, verseNumber: 10 },
  { book: BibleBook.EXODUS, chapterNumber: 3, id: 'burning-bush', level: DrawingLevel.SIMPLE, question: storyCopy.text.burningBushQuestion, testament: Testament.OLD, title: storyCopy.text.burningBushTitle, verse: storyCopy.text.burningBushVerse, verseNumber: 5 },
  { book: BibleBook.EXODUS, chapterNumber: 14, id: 'red-sea', level: DrawingLevel.DETAILED, question: storyCopy.text.redSeaQuestion, testament: Testament.OLD, title: storyCopy.text.redSeaTitle, verse: storyCopy.text.redSeaVerse, verseNumber: 22 },
  { book: BibleBook.EXODUS, chapterNumber: 16, id: 'manna', level: DrawingLevel.SIMPLE, question: storyCopy.text.mannaQuestion, testament: Testament.OLD, title: storyCopy.text.mannaTitle, verse: storyCopy.text.mannaVerse, verseNumber: 15 },
  { book: BibleBook.DEUTERONOMY, chapterNumber: 6, id: 'law-tablets', level: DrawingLevel.SIMPLE, question: storyCopy.text.lawTabletsQuestion, testament: Testament.OLD, title: storyCopy.text.lawTabletsTitle, verse: storyCopy.text.lawTabletsVerse, verseNumber: 5 },
  { book: BibleBook.JOSHUA, chapterNumber: 1, id: 'jericho-walls', level: DrawingLevel.DETAILED, question: storyCopy.text.jerichoWallsQuestion, testament: Testament.OLD, title: storyCopy.text.jerichoWallsTitle, verse: storyCopy.text.jerichoWallsVerse, verseNumber: 9 },
  { book: BibleBook.RUTH, chapterNumber: 1, id: 'ruth-naomi', level: DrawingLevel.SIMPLE, question: storyCopy.text.ruthNaomiQuestion, testament: Testament.OLD, title: storyCopy.text.ruthNaomiTitle, verse: storyCopy.text.ruthNaomiVerse, verseNumber: 16 },
  { book: BibleBook.FIRST_SAMUEL, chapterNumber: 3, id: 'samuel-listens', level: DrawingLevel.DETAILED, question: storyCopy.text.samuelListensQuestion, testament: Testament.OLD, title: storyCopy.text.samuelListensTitle, verse: storyCopy.text.samuelListensVerse, verseNumber: 10 },
  { book: BibleBook.FIRST_SAMUEL, chapterNumber: 16, id: 'shepherd-david', level: DrawingLevel.SIMPLE, question: storyCopy.text.shepherdDavidQuestion, testament: Testament.OLD, title: storyCopy.text.shepherdDavidTitle, verse: storyCopy.text.shepherdDavidVerse, verseNumber: 7 },
  { book: BibleBook.FIRST_SAMUEL, chapterNumber: 17, id: 'david-goliath', level: DrawingLevel.SIMPLE, question: storyCopy.text.davidGoliathQuestion, testament: Testament.OLD, title: storyCopy.text.davidGoliathTitle, verse: storyCopy.text.davidGoliathVerse, verseNumber: 45 },
  { book: BibleBook.PSALMS, chapterNumber: 150, id: 'david-harp', level: DrawingLevel.SIMPLE, question: storyCopy.text.davidHarpQuestion, testament: Testament.OLD, title: storyCopy.text.davidHarpTitle, verse: storyCopy.text.davidHarpVerse, verseNumber: 6 },
  { book: BibleBook.FIRST_KINGS, chapterNumber: 17, id: 'elijah-ravens', level: DrawingLevel.DETAILED, question: storyCopy.text.elijahRavensQuestion, testament: Testament.OLD, title: storyCopy.text.elijahRavensTitle, verse: storyCopy.text.elijahRavensVerse, verseNumber: 6 },
  { book: BibleBook.ESTHER, chapterNumber: 4, id: 'queen-esther', level: DrawingLevel.DETAILED, question: storyCopy.text.queenEstherQuestion, testament: Testament.OLD, title: storyCopy.text.queenEstherTitle, verse: storyCopy.text.queenEstherVerse, verseNumber: 14 },
  { book: BibleBook.DANIEL, chapterNumber: 6, id: 'daniel-lions', level: DrawingLevel.DETAILED, question: storyCopy.text.danielLionsQuestion, testament: Testament.OLD, title: storyCopy.text.danielLionsTitle, verse: storyCopy.text.danielLionsVerse, verseNumber: null },
  { book: BibleBook.JONAH, chapterNumber: 2, id: 'jonah-fish', level: DrawingLevel.SIMPLE, question: storyCopy.text.jonahFishQuestion, testament: Testament.OLD, title: storyCopy.text.jonahFishTitle, verse: storyCopy.text.jonahFishVerse, verseNumber: null },
  { book: BibleBook.ISAIAH, chapterNumber: 11, id: 'wolf-and-lamb', level: DrawingLevel.DETAILED, question: storyCopy.text.wolfAndLambQuestion, testament: Testament.OLD, title: storyCopy.text.wolfAndLambTitle, verse: storyCopy.text.wolfAndLambVerse, verseNumber: 6 },
  { book: BibleBook.LUKE, chapterNumber: 1, id: 'annunciation', level: DrawingLevel.SIMPLE, question: storyCopy.text.annunciationQuestion, testament: Testament.NEW, title: storyCopy.text.annunciationTitle, verse: storyCopy.text.annunciationVerse, verseNumber: 30 },
  { book: BibleBook.LUKE, chapterNumber: 2, id: 'jesus-birth', level: DrawingLevel.DETAILED, question: storyCopy.text.jesusBirthQuestion, testament: Testament.NEW, title: storyCopy.text.jesusBirthTitle, verse: storyCopy.text.jesusBirthVerse, verseNumber: 7 },
  { book: BibleBook.LUKE, chapterNumber: 2, id: 'shepherds-angels', level: DrawingLevel.SIMPLE, question: storyCopy.text.shepherdsAngelsQuestion, testament: Testament.NEW, title: storyCopy.text.shepherdsAngelsTitle, verse: storyCopy.text.shepherdsAngelsVerse, verseNumber: 10 },
  { book: BibleBook.MATTHEW, chapterNumber: 2, id: 'wise-men', level: DrawingLevel.DETAILED, question: storyCopy.text.wiseMenQuestion, testament: Testament.NEW, title: storyCopy.text.wiseMenTitle, verse: storyCopy.text.wiseMenVerse, verseNumber: 10 },
  { book: BibleBook.LUKE, chapterNumber: 2, id: 'boy-jesus-temple', level: DrawingLevel.SIMPLE, question: storyCopy.text.boyJesusTempleQuestion, testament: Testament.NEW, title: storyCopy.text.boyJesusTempleTitle, verse: storyCopy.text.boyJesusTempleVerse, verseNumber: 52 },
  { book: BibleBook.MATTHEW, chapterNumber: 3, id: 'jesus-baptism', level: DrawingLevel.SIMPLE, question: storyCopy.text.jesusBaptismQuestion, testament: Testament.NEW, title: storyCopy.text.jesusBaptismTitle, verse: storyCopy.text.jesusBaptismVerse, verseNumber: 17 },
  { book: BibleBook.MATTHEW, chapterNumber: 4, id: 'fishers-of-people', level: DrawingLevel.DETAILED, question: storyCopy.text.fishersOfPeopleQuestion, testament: Testament.NEW, title: storyCopy.text.fishersOfPeopleTitle, verse: storyCopy.text.fishersOfPeopleVerse, verseNumber: 19 },
  { book: BibleBook.MATTHEW, chapterNumber: 6, id: 'birds-of-the-air', level: DrawingLevel.SIMPLE, question: storyCopy.text.birdsOfTheAirQuestion, testament: Testament.NEW, title: storyCopy.text.birdsOfTheAirTitle, verse: storyCopy.text.birdsOfTheAirVerse, verseNumber: 26 },
  { book: BibleBook.MATTHEW, chapterNumber: 7, id: 'house-on-rock', level: DrawingLevel.SIMPLE, question: storyCopy.text.houseOnRockQuestion, testament: Testament.NEW, title: storyCopy.text.houseOnRockTitle, verse: storyCopy.text.houseOnRockVerse, verseNumber: 24 },
  { book: BibleBook.MATTHEW, chapterNumber: 13, id: 'sower', level: DrawingLevel.DETAILED, question: storyCopy.text.sowerQuestion, testament: Testament.NEW, title: storyCopy.text.sowerTitle, verse: storyCopy.text.sowerVerse, verseNumber: 8 },
  { book: BibleBook.MARK, chapterNumber: 4, id: 'calming-storm', level: DrawingLevel.SIMPLE, question: storyCopy.text.calmingStormQuestion, testament: Testament.NEW, title: storyCopy.text.calmingStormTitle, verse: storyCopy.text.calmingStormVerse, verseNumber: 39 },
  { book: BibleBook.MATTHEW, chapterNumber: 14, id: 'walking-on-water', level: DrawingLevel.SIMPLE, question: storyCopy.text.walkingOnWaterQuestion, testament: Testament.NEW, title: storyCopy.text.walkingOnWaterTitle, verse: storyCopy.text.walkingOnWaterVerse, verseNumber: 27 },
  { book: BibleBook.JOHN, chapterNumber: 6, id: 'loaves-and-fish', level: DrawingLevel.DETAILED, question: storyCopy.text.loavesAndFishQuestion, testament: Testament.NEW, title: storyCopy.text.loavesAndFishTitle, verse: storyCopy.text.loavesAndFishVerse, verseNumber: 9 },
  { book: BibleBook.MARK, chapterNumber: 2, id: 'friends-roof', level: DrawingLevel.DETAILED, question: storyCopy.text.friendsRoofQuestion, testament: Testament.NEW, title: storyCopy.text.friendsRoofTitle, verse: storyCopy.text.friendsRoofVerse, verseNumber: 5 },
  { book: BibleBook.LUKE, chapterNumber: 10, id: 'good-samaritan', level: DrawingLevel.DETAILED, question: storyCopy.text.goodSamaritanQuestion, testament: Testament.NEW, title: storyCopy.text.goodSamaritanTitle, verse: storyCopy.text.goodSamaritanVerse, verseNumber: 37 },
  { book: BibleBook.LUKE, chapterNumber: 15, id: 'lost-sheep', level: DrawingLevel.SIMPLE, question: storyCopy.text.lostSheepQuestion, testament: Testament.NEW, title: storyCopy.text.lostSheepTitle, verse: storyCopy.text.lostSheepVerse, verseNumber: 6 },
  { book: BibleBook.LUKE, chapterNumber: 15, id: 'returning-son', level: DrawingLevel.SIMPLE, question: storyCopy.text.returningSonQuestion, testament: Testament.NEW, title: storyCopy.text.returningSonTitle, verse: storyCopy.text.returningSonVerse, verseNumber: 20 },
  { book: BibleBook.LUKE, chapterNumber: 17, id: 'ten-lepers', level: DrawingLevel.DETAILED, question: storyCopy.text.tenLepersQuestion, testament: Testament.NEW, title: storyCopy.text.tenLepersTitle, verse: storyCopy.text.tenLepersVerse, verseNumber: 15 },
  { book: BibleBook.MARK, chapterNumber: 10, id: 'jesus-children', level: DrawingLevel.SIMPLE, question: storyCopy.text.jesusChildrenQuestion, testament: Testament.NEW, title: storyCopy.text.jesusChildrenTitle, verse: storyCopy.text.jesusChildrenVerse, verseNumber: 14 },
  { book: BibleBook.LUKE, chapterNumber: 19, id: 'zacchaeus', level: DrawingLevel.SIMPLE, question: storyCopy.text.zacchaeusQuestion, testament: Testament.NEW, title: storyCopy.text.zacchaeusTitle, verse: storyCopy.text.zacchaeusVerse, verseNumber: 5 },
  { book: BibleBook.MATTHEW, chapterNumber: 21, id: 'palm-sunday', level: DrawingLevel.DETAILED, question: storyCopy.text.palmSundayQuestion, testament: Testament.NEW, title: storyCopy.text.palmSundayTitle, verse: storyCopy.text.palmSundayVerse, verseNumber: 9 },
  { book: BibleBook.MATTHEW, chapterNumber: 28, id: 'empty-tomb', level: DrawingLevel.DETAILED, question: storyCopy.text.emptyTombQuestion, testament: Testament.NEW, title: storyCopy.text.emptyTombTitle, verse: storyCopy.text.emptyTombVerse, verseNumber: 6 },
  { book: BibleBook.ACTS, chapterNumber: 2, id: 'pentecost', level: DrawingLevel.SIMPLE, question: storyCopy.text.pentecostQuestion, testament: Testament.NEW, title: storyCopy.text.pentecostTitle, verse: storyCopy.text.pentecostVerse, verseNumber: 4 },
  { book: BibleBook.ACTS, chapterNumber: 9, id: 'dorcas', level: DrawingLevel.SIMPLE, question: storyCopy.text.dorcasQuestion, testament: Testament.NEW, title: storyCopy.text.dorcasTitle, verse: storyCopy.text.dorcasVerse, verseNumber: 36 },
] as const satisfies ReadonlyArray<Story>;

export function storyReference({ book, chapterNumber, verseNumber }: Story): string {
  const { name, ordinal } = bibleBooks[book];
  return verseReference({ bookName: name, bookOrdinal: ordinal, chapterNumber, verseNumber });
}

export function testamentStoryCount(testament: Testament): number {
  return stories.filter((story) => story.testament === testament).length;
}

export type Story = {
  book: BibleBook;
  chapterNumber: number;
  id: string;
  level: DrawingLevel;
  question: string;
  testament: Testament;
  title: string;
  verse: string;
  verseNumber: number | null;
};
