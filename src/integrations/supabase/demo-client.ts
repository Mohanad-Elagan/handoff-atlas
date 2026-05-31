// Minimal in-memory stand-in for the Supabase client used in public demo mode.
//
// It implements only the subset of the supabase-js fluent query API that this
// app actually uses (.from().select()/.insert()/.update() with .eq/.not/.order/
// .maybeSingle). Builders are thenable, so `await supabase.from(...)...` resolves
// to a `{ data, error }` shape just like the real client. No network calls are
// ever made.

import { createDemoStore, type DemoRow, type DemoStore, type DemoTableName } from "./demo-data";

type QueryResult = { data: DemoRow[] | DemoRow | null; error: null };

function genId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `demo-${Math.random().toString(36).slice(2)}-${Date.now()}`;
}

function compare(a: unknown, b: unknown): number {
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a ?? "").localeCompare(String(b ?? ""));
}

class DemoQueryBuilder implements PromiseLike<QueryResult> {
  private filters: ((row: DemoRow) => boolean)[] = [];
  private orderKey: string | null = null;
  private orderAsc = true;
  private single = false;
  private op: "select" | "insert" | "update" = "select";
  private payload: DemoRow | DemoRow[] | null = null;

  constructor(
    private store: DemoStore,
    private table: DemoTableName,
  ) {}

  select(_columns?: string): this {
    void _columns;
    if (this.op !== "insert" && this.op !== "update") this.op = "select";
    return this;
  }

  insert(values: DemoRow | DemoRow[]): this {
    this.op = "insert";
    this.payload = values;
    return this;
  }

  update(values: DemoRow): this {
    this.op = "update";
    this.payload = values;
    return this;
  }

  eq(column: string, value: unknown): this {
    this.filters.push((row) => row[column] === value);
    return this;
  }

  // Supports the `.not("col", "is", null)` => "col IS NOT null" pattern.
  not(column: string, _operator: string, value: unknown): this {
    void _operator;
    this.filters.push((row) => row[column] !== value);
    return this;
  }

  order(column: string, opts?: { ascending?: boolean }): this {
    this.orderKey = column;
    this.orderAsc = opts?.ascending ?? true;
    return this;
  }

  maybeSingle(): this {
    this.single = true;
    return this;
  }

  private rows(): DemoRow[] {
    return this.store[this.table] ?? [];
  }

  private applyFilters(rows: DemoRow[]): DemoRow[] {
    return rows.filter((row) => this.filters.every((f) => f(row)));
  }

  private run(): QueryResult {
    if (this.op === "insert") {
      const values = Array.isArray(this.payload)
        ? this.payload
        : this.payload
          ? [this.payload]
          : [];
      const inserted = values.map((v) => {
        const row: DemoRow = {
          id: genId(),
          created_at: new Date().toISOString(),
          ...v,
        };
        this.rows().push(row);
        return row;
      });
      return { data: this.single ? (inserted[0] ?? null) : inserted, error: null };
    }

    if (this.op === "update") {
      const patch = (this.payload as DemoRow) ?? {};
      const matched = this.applyFilters(this.rows());
      for (const row of matched) Object.assign(row, patch);
      return { data: this.single ? (matched[0] ?? null) : matched, error: null };
    }

    // select
    const result = this.applyFilters([...this.rows()]);
    if (this.orderKey) {
      const key = this.orderKey;
      result.sort((a, b) => {
        const c = compare(a[key], b[key]);
        return this.orderAsc ? c : -c;
      });
    }
    if (this.single) return { data: result[0] ?? null, error: null };
    return { data: result, error: null };
  }

  then<TResult1 = QueryResult, TResult2 = never>(
    onfulfilled?: ((value: QueryResult) => TResult1 | PromiseLike<TResult1>) | null,
    onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null,
  ): PromiseLike<TResult1 | TResult2> {
    return Promise.resolve(this.run()).then(onfulfilled, onrejected);
  }
}

export function createDemoSupabaseClient() {
  const store = createDemoStore();
  return {
    from(table: DemoTableName) {
      return new DemoQueryBuilder(store, table);
    },
  };
}
