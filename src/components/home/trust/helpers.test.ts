// Dependencies
import { describe, expect, it } from "vitest";
import { nl } from "../../../i18n/translations/nl";
import { LEGAL } from "../../../site/constants";
import { fillTrustLegal } from "./helpers";

describe("fillTrustLegal", () => {
  it("puts the KvK number into the legal line", () => {
    const line = fillTrustLegal(nl["trust.legal"]);
    expect(line).toContain(LEGAL.KVK_NUMBER);
    expect(line).not.toContain("{kvk}");
  });
});
