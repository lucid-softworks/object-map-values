import { describe, expect, expectTypeOf, it, vi } from "vitest";

import { mapValues } from "../src/index.js";

describe("mapValues", () => {
  it("transforms values while preserving keys", () => {
    expect(mapValues({ first: 2, second: 3 }, (value) => value * 2)).toEqual({
      first: 4,
      second: 6,
    });
  });

  it("supports symbols and callback context", () => {
    const symbol = Symbol("value");
    const object = { first: 1, [symbol]: 2 };
    const transform = vi.fn<
      (
        value: number,
        key: "first" | typeof symbol,
        input: typeof object,
      ) => string
    >((value, key) => `${String(key)}:${value}`);

    const result = mapValues(object, transform);

    expect(result.first).toBe("first:1");
    expect(result[symbol]).toBe("Symbol(value):2");
    expect(transform).toHaveBeenCalledWith(1, "first", object);
    expect(transform).toHaveBeenCalledWith(2, symbol, object);
    expectTypeOf(result).toEqualTypeOf<{
      first: string;
      [symbol]: string;
    }>();
  });

  it("ignores inherited and non-enumerable properties", () => {
    const object = Object.create({ inherited: 1 }) as {
      inherited: number;
      visible: number;
      hidden: number;
    };
    object.visible = 2;
    Object.defineProperty(object, "hidden", { value: 3 });

    expect(mapValues(object, String)).toEqual({ visible: "2" });
  });
});
