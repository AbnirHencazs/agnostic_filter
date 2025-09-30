import type { FilterSchema } from "@agfilter/core";

export const CarsSchema: FilterSchema = {
  fields: [
    { name: "modelo", label: "Modelo", type: "string" },
    { name: "año", label: "Año", type: "number" },
  ],
  operatorsByType: {
    string: ["eq", "neq", "contains", "ends_with"],
    number: ["eq", "neq", "gt"],
    boolean: [],
    date: [],
  },
};
