export class EmptyPageError extends Error {
  constructor(name: string) {
    super(`The page ${name} has no drawing to import.`);
    this.name = 'EmptyPageError';
  }
}
