import { readFileSync } from 'fs';
import { UserData } from '../data/UserData';
import { XMLParser } from 'fast-xml-parser';

export class XmlIterator implements Iterable<UserData> {
  private users: UserData[];

  constructor(filePath: string) {
    const xml = readFileSync(filePath, 'utf-8');
    const parser = new XMLParser({ ignoreAttributes: false });
    const parsed = parser.parse(xml);
    const raw = parsed?.users?.user ?? [];
    const list = Array.isArray(raw) ? raw : [raw];
    this.users = list.map((u: any) => ({
      id: Number(u.id),
      name: String(u.name),
      email: String(u.email),
      phone: String(u.phone),
    }));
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
