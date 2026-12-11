import { describe, expect, it } from "vitest";
import { controleerTelefoon, waCijfers } from "./telefoon";

const ok = (v: string) => {
  const r = controleerTelefoon(v);
  if (!r.ok) throw new Error(`${v}: ${r.fout}`);
  return r.nummer;
};
const fout = (v: string) => {
  const r = controleerTelefoon(v);
  if (r.ok) throw new Error(`${v} zou fout moeten zijn, maar gaf ${r.nummer}`);
  return r.fout;
};

describe("controleerTelefoon", () => {
  it("aanvaardt gsm-nummers in elke schrijfwijze", () => {
    for (const v of ["0470123456", "0470 12 34 56", "0470/12.34.56", "+32 470 12 34 56", "+32470123456", "0032 470 12 34 56", "32470123456", "+32 (0)470 12 34 56", "470123456"]) {
      expect(ok(v)).toBe("0470 12 34 56");
    }
    expect(ok("0499 87 65 43")).toBe("0499 87 65 43");
  });

  it("aanvaardt vaste nummers", () => {
    expect(ok("03 123 45 67")).toBe("03 123 45 67");
    expect(ok("+32 3 123 45 67")).toBe("03 123 45 67");
    expect(ok("011 12 34 56")).toBe("011 12 34 56");
    expect(ok("015/21.43.65")).toBe("015 21 43 65");
    expect(ok("09 222 33 44")).toBe("09 222 33 44");
    expect(ok("04 222 33 44")).toBe("04 222 33 44");
  });

  it("weigert een vergeten of extra cijfer", () => {
    expect(fout("0470 12 34 5")).toMatch(/ontbreekt een cijfer/);
    expect(fout("0470 12 34")).toMatch(/ontbreken 2 cijfers/);
    expect(fout("0470 12 34 567")).toMatch(/een cijfer te veel/);
    expect(fout("+32 470 12 34 5")).toMatch(/ontbreekt/);
    expect(fout("03 123 45 6")).toMatch(/ontbreekt een cijfer/);
    expect(fout("011 12 34 567")).toMatch(/te veel/);
    expect(fout("0470")).toMatch(/ontbreken 6 cijfers/);
  });

  it("weigert letters en nepnummers", () => {
    expect(fout("0470 12 34 5a")).toMatch(/alleen uit cijfers/);
    expect(fout("0470 00 00 00")).toMatch(/geen echt nummer/);
    expect(fout("0499 99 99 99")).toMatch(/geen echt nummer/);
    expect(fout("")).toMatch(/Vul je telefoonnummer in/);
  });

  it("laat buitenlandse nummers door", () => {
    expect(ok("+31 6 12345678")).toBe("+31 612345678");
    expect(ok("0031 6 1234 5678")).toBe("+31 612345678");
    expect(fout("+31 6 1234567")).toMatch(/Nederlands/);
    expect(ok("+49 171 1234567")).toBe("+49 1711234567");
  });

  it("maakt WhatsApp-cijfers", () => {
    expect(waCijfers("0470 12 34 56")).toBe("32470123456");
    expect(waCijfers("+31 612345678")).toBe("31612345678");
  });
});
