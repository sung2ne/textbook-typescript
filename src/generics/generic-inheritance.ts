
import { Entity, Repository } from "./repository";

class TimestampedRepository<T extends Entity> extends Repository<T> {
  private timestamps: Map<number, { created: Date; updated: Date }> = new Map();

  create(data: Omit<T, "id">): T {
    const item = super.create(data);
    this.timestamps.set(item.id, {
      created: new Date(),
      updated: new Date(),
    });
    return item;
  }

  update(id: number, data: Partial<Omit<T, "id">>): T | undefined {
    const item = super.update(id, data);
    if (item) {
      const ts = this.timestamps.get(id);
      if (ts) {
        ts.updated = new Date();
      }
    }
    return item;
  }

  getTimestamps(id: number) {
    return this.timestamps.get(id);
  }
}
