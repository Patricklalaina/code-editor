import { describe, expect, it } from "vitest";
import { shorten } from "./shorten";

const CID = "bafybeigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzdi";

describe("shorten", () => {
  it("keeps short strings untouched", () => {
    expect(shorten("abc")).toBe("abc");
  });

  it("cuts the middle of long strings, keeping both ends", () => {
    const result = shorten(CID);
    expect(result.startsWith(CID.slice(0, 28))).toBe(true);
    expect(result.endsWith(CID.slice(-8))).toBe(true);
    expect(result).toContain("…");
    expect(result.length).toBe(28 + 1 + 8);
  });
});
