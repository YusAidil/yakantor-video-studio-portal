import { describe, expect, it } from "vitest";
import { dataSchema, monthly, published, saveItem, seed } from "@/lib/portal-data";
import { report } from "@/lib/report";

describe("portal demo", () => {
  it("keeps existing accounts and activity when loading a pre-Academy store", () => {
    const { home, ...previous } = seed("2026-12-17");
    previous.users = previous.users.map(({ review, ...user }) => user);
    previous.users[0]!.name = "Admin Lokal";
    const upgraded = dataSchema.parse(previous);
    expect(upgraded.home).toEqual(home);
    expect(upgraded.users).toEqual(previous.users);
    expect(upgraded.tickets).toEqual(previous.tickets);
  });
  it("counts only events inside both inclusive date boundaries, even across years", () => {
    const data = seed("2027-01-17");
    data.downloads = ["2026-12-30", "2026-12-31", "2027-01-01", "2027-01-02"].map((date, i) => ({
      ...data.downloads[0]!,
      date,
      id: String(i),
    }));
    const result = report(data, "2026-12-31", "2027-01-01");
    expect(result.points.map((p) => p.downloads)).toEqual([1, 1]);
    expect(result.totals.downloads).toBe(2);
    expect(result.totals.tickets).toBe(
      data.tickets.filter((q) => q.messages[0]!.date === "2027-01-01").length,
    );
  });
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
