import { readFileSync } from 'fs';
import { UserData } from '../data/UserData';

export class CsvIterator implements Iterable<UserData> {
  private users: UserData[];

  constructor(filePath: string) {
    const lines = readFileSync(filePath, 'utf-8').trim().split('\n');
    // skip header line
    this.users = lines.slice(1).map((line) => {
      const [id, name, email, phone] = line.split(',');
      return { id: Number(id), name, email, phone };
    });
  }

  [Symbol.iterator](): Iterator<UserData> {
    let index = 0;
    const users = this.users;
    return {
      next(): IteratorResult<UserData> {
        if (index < users.length) {
          return { value: users[index++], done: false };
        }
        return { value: undefined as any, done: true };
      },
    };
  }
}
