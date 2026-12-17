import { describe, expect, it } from "vitest";
import { dataSchema, monthly, published, saveItem, seed } from "@/lib/portal-data";

describe("portal demo", () => {
  it("restores a coherent six-month dataset on the first day of a new year", () => {
    const now = "2027-01-01";
    const data = dataSchema.parse(JSON.parse(JSON.stringify(seed(now))));
    const totals = monthly(data, now);
    expect(totals[0]?.month).toBe("2026-08");
    expect(totals.at(-1)?.month).toBe("2027-01");
    expect(totals.reduce((total, point) => total + point.downloads, 0)).toBe(data.downloads.length);
    expect(totals.reduce((total, point) => total + point.users, 0)).toBe(data.users.length);
    for (const entry of data.downloads) {
      const owner = data.users.find((u) => u.id === entry.client);
      expect(owner?.role).toBe("client");
      expect(owner && owner.joined <= entry.date && entry.date <= now).toBe(true);
    }
  });
  it("hides drafts and restores the previous latest version when a publication is withdrawn", () => {
    const releases = seed("2026-12-17").releases;
    const draft = { ...releases[0]!, id: "draft", version: "v2.0.0", published: false };
    const edited = saveItem(releases, draft);
    expect(published(edited)).toEqual(releases);
    const live = saveItem(edited, { ...draft, published: true });
    expect(published(live)[0]?.version).toBe(draft.version);
    expect(published(saveItem(live, draft))).toEqual(releases);
  });
});
