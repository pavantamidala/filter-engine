// Types
export interface FieldSchema {
  key: string;
  label: string;
  type: "string" | "number" | "boolean" | "date" | "enum";
  options?: string[];
}

export interface FilterCondition {
  field: string;
  operator: string;
  value: unknown;
}

export interface FilterGroup {
  combinator: "and" | "or";
  conditions: (FilterCondition | FilterGroup)[];
}

export interface FilterEngineConfig {
  schema: FieldSchema[];
  rules: FilterGroup;
}

// You build this. Start here.
export function createFilterEngine(config: FilterEngineConfig) {
  const { schema, rules } = config;

  // TODO: buildPredicate
  // TODO: toQueryString
  // TODO: toServerQuery
  // TODO: getUIHints
  // TODO: validate

  return {
    apply: (data: Record<string, unknown>[]) => data, // placeholder
    schema,
    rules,
  };
}
