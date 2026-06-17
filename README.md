# neo-design-patterns-hw-09

GoIT Neoversity — Design Patterns. Homework 9: Template Method + Iterator.

## Pattern: Template Method

`DataExporter` defines the fixed export algorithm in `export()`:

```
load() → transform() → beforeRender() → render() → afterRender() → save()
```

- `load()` and `transform()` — shared implementation in base class
- `beforeRender()` / `afterRender()` — hooks with empty default (XmlExporter overrides afterRender)
- `render()` / `save()` — abstract, each subclass implements its own

### Adding a new format

```ts
export class YamlExporter extends DataExporter {
  protected render(): string { /* format data as YAML */ }
  protected save(): void { /* write to users.yaml */ }
}
```

## Pattern: Iterator

Each `XxxIterator` implements `Iterable<UserData>` with `[Symbol.iterator]()`.
Files are read once in the constructor, then iterated lazily via `for...of`.

## Project structure

```
src/
  data/UserData.ts
  exporters/
    DataExporter.ts   ← Template Method base
    CsvExporter.ts
    JsonExporter.ts
    XmlExporter.ts
  iterators/
    CsvIterator.ts
    JsonIterator.ts
    XmlIterator.ts
  main.ts             ← export to files
  main-iterate.ts     ← iterate exported files
```

## Run

```bash
npm install

# Step 1: export data to dist/
npx ts-node src/main.ts

# Step 2: iterate the exported files
npx ts-node src/main-iterate.ts
```
