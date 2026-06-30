export abstract class BaseRepository<T> {
  protected constructor(protected readonly entity: T) {}
}