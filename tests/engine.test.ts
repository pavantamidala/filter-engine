import { describe, it, expect } from "vitest";
import { createFilterEngine } from "../src/index";

describe("createFilterEngine", () => {
  const schema = [
    { key: "name", label: "Name", type: "string" as const },
    { key: "age", label: "Age", type: "number" as const },
    { key: "active", label: "Active", type: "boolean" as const },
  ];

  const data = [
    { name: "Alice", age: 30, active: true },
    { name: "Bob", age: 25, active: false },
    { name: "Charlie", age: 35, active: true },
  ];

  it("should return all data with empty rules", () => {
    const engine = createFilterEngine({
      schema,
      rules: { combinator: "and", conditions: [] },
    });
    expect(engine.apply(data)).toHaveLength(3);
  });

  it("should filter by string equals", () => {
    const engine = createFilterEngine({
      schema,
      rules: {
        combinator: "and",
        conditions: [{ field: "name", operator: "equals", value: "Alice" }],
      },
    });
    // This will fail until you implement buildPredicate
    // That's your first task
    expect(engine.apply(data)).toHaveLength(1);
  });

  it("should filter by number greater than", () => {
    const engine = createFilterEngine({
      schema,
      rules: {
        combinator: "and",
        conditions: [{ field: "age", operator: "gt", value: 28 }],
      },
    });
    expect(engine.apply(data)).toHaveLength(2);
  });

  it("should handle OR combinator", () => {
    const engine = createFilterEngine({
      schema,
      rules: {
        combinator: "or",
        conditions: [
          { field: "name", operator: "equals", value: "Alice" },
          { field: "name", operator: "equals", value: "Bob" },
        ],
      },
    });
    expect(engine.apply(data)).toHaveLength(2);
  });
});
