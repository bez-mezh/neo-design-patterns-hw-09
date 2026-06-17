import { UserData } from '../data/UserData';
import fetch from 'node-fetch';

export abstract class DataExporter {
  protected data: UserData[] = [];
  protected result: string = '';

  // Template Method — fixed algorithm
  public async export(): Promise<void> {
    await this.load();
    this.transform();
    this.beforeRender();
    this.result = this.render();
    this.afterRender();
    this.save();
  }

  protected async load(): Promise<void> {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    const raw = (await response.json()) as any[];
    this.data = raw.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      phone: u.phone,
    }));
  }

  protected transform(): void {
    // keep only needed fields, sort by name
    this.data = this.data
      .map(({ id, name, email, phone }) => ({ id, name, email, phone }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  // hooks — empty by default
  protected beforeRender(): void {}
  protected afterRender(): void {}

  protected abstract render(): string;
  protected abstract save(): void;
}
