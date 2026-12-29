export class TestDataBuilder<T extends object> {
  private value: T;

  constructor(initialValue: T) {
    this.value = { ...initialValue };
  }

  set<K extends keyof T>(key: K, value: T[K]): this {
    this.value = { ...this.value, [key]: value };
    return this;
  }

  merge(overrides: Partial<T>): this {
    this.value = { ...this.value, ...overrides };
    return this;
  }

  build(): T {
    return { ...this.value };
  }
}
