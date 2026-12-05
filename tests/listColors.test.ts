import { describe, expect, it } from "vitest";
import { listColorOf, listShade, listShades } from "../src/model/labelColors";

describe("list colors", () => {
  it("stores a standard shade as its Trello name and any other color as itself", () => {
    expect(listColorOf(listShades[1])).toBe("yellow");
    expect(listColorOf("#BAF3DB")).toBe("green");
    expect(listColorOf("#123456")).toBe("#123456");
  });

  it("shows a Trello name as its light shade and a custom color as it is", () => {
    expect(listShade("green")).toBe("#baf3db");
    expect(listShade("#123456")).toBe("#123456");
    expect(listShade(undefined)).toBeUndefined();
  });
});
