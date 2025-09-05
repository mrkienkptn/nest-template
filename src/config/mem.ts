import { Injectable, Global, Module, Logger } from '@nestjs/common';

type MemDbStore = Map<string, Map<string, any>>;

@Injectable()
export class Mem {
  constructor () {
    Logger.log('init mem')
  }
  private store: MemDbStore = new Map();

  get<T = any>(category: string, key: string): T | undefined {
    return this.store.get(category)?.get(key);
  }

  set<T = any>(category: string, key: string, value: T): void {
    if (!this.store.has(category)) {
      this.store.set(category, new Map());
    }
    this.store.get(category)!.set(key, value);
  }
}

@Global()
@Module({
  providers: [Mem],
  exports: [Mem],
})
export class MemModule {}
