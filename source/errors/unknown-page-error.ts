export class UnknownPageError extends Error {
  constructor(names: ReadonlyArray<string>) {
    super(`These pages are unknown: ${names.join(', ')}.`);
    this.name = 'UnknownPageError';
  }
}
