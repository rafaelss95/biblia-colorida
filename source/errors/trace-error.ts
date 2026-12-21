export class TraceError extends Error {
  constructor(name: string, reason: string) {
    super(`Potrace could not trace the page ${name}: ${reason}.`);
    this.name = 'TraceError';
  }
}
