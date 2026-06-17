import { DataExporter } from './DataExporter';
import { writeFileSync, existsSync, mkdirSync } from 'fs';
import { dirname } from 'path';

const OUTPUT = './dist/users.csv';

export class CsvExporter extends DataExporter {
  protected render(): string {
    const header = 'id,name,email,phone';
    const rows = this.data.map(
      (u) => `${u.id},${u.name},${u.email},${u.phone}`
    );
    return [header, ...rows].join('\n');
  }

  protected save(): void {
    const dir = dirname(OUTPUT);
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
    writeFileSync(OUTPUT, this.result, 'utf-8');
    console.log(`Saved: ${OUTPUT}`);
  }
}
