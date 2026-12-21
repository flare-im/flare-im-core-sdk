import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { TimelineViewState, timelineRowKey } from "../src/generated/api/timeline";
import type { Message } from "../src/generated/model";
import {
  timelineViewPageResponseFromJson,
  viewOpenResponseFromJson,
  viewUpdateFromJson,
} from "../src/generated/adapter/codec/wireCodec";

type Step = { open?: unknown; event?: unknown; snapshot?: unknown; page?: unknown; expect?: Record<string, unknown> };
type Case = { name: string; steps: Step[] };

const vectors = JSON.parse(
  fs.readFileSync(path.resolve(process.cwd(), "../../sdk-spec/golden/view/timeline-arrival.json"), "utf8"),
) as { cases: Case[] };

describe("timeline arrival vectors", () => {
  it("has cases", () => expect(vectors.cases.length).toBeGreaterThan(0));
  for (const vector of vectors.cases) {
    it(vector.name, () => {
      const state = new TimelineViewState();
      for (const step of vector.steps) {
        if (step.open) state.open(viewOpenResponseFromJson(step.open));
        else if (step.event) state.receive(viewUpdateFromJson(step.event));
        else if (step.snapshot) state.replace(viewOpenResponseFromJson(step.snapshot));
        else if (step.page) state.paged(timelineViewPageResponseFromJson(step.page));
        else {
          const want = step.expect!;
          expect(state.rows.map(timelineRowKey)).toEqual(want.rows);
          expect(state.revision).toBe(want.revision);
          expect(state.needsSnapshot).toBe(want.needsSnapshot);
          expect(state.hasOlder).toBe(want.hasOlder);
          expect(state.hasNewer).toBe(want.hasNewer);
          expect(state.attachedToLatest).toBe(want.attachedToLatest);
          if (want.freshness) expect(state.freshness).toEqual(want.freshness);
        }
      }
    });
  }

  it("resolves body link text after the Engine snapshot, prepend, append and upsert", () => {
    const fixture = JSON.parse(
      fs.readFileSync(path.resolve(process.cwd(), "../../sdk-spec/golden/view/timeline-body-links.json"), "utf8"),
    ) as { open: unknown; updates: unknown[] };
    const state = new TimelineViewState();
    state.open(viewOpenResponseFromJson(fixture.open));

    const forwarded = ["必应", "example.com", "https://exam", "ple.org"];
    const older = ["https://example.org"];
    const card = ["https://example.net"];
    const rendered = () => state.rows.map(renderedBodyLinks);
    expect(rendered()).toEqual([forwarded]);
    expect(state.rows[0]?.bodyLinks?.map(link => link.target.activation)).toEqual([
      "confirmHidden", "confirmSuspicious", "direct", "direct",
    ]);
    expect(state.rows[0]?.bodyLinks?.map(link => link.rawUrl)).toEqual([
      "https://www.bing.com", "https://other.test", "https://example.org", "https://example.org",
    ]);
    expect(fixture.updates).toHaveLength(3);
    const after = [[older, forwarded], [older, forwarded, card], [older, ["example.org:8443/path"], card]];
    for (const [index, event] of fixture.updates.entries()) {
      state.receive(viewUpdateFromJson(event));
      expect(state.needsSnapshot).toBe(false);
      expect(rendered()).toEqual(after[index]);
    }
  });

  it("refuses a message without its row key", () => {
    expect(() => timelineRowKey({ timelineKey: "" } as never)).toThrow(/timelineKey/);
  });
});

function renderedBodyLinks(row: Message): string[] {
  return (row.bodyLinks ?? []).map(link => {
    let displayed: unknown = row.content?.data;
    expect(link.path === "" || link.path.startsWith("/")).toBe(true);
    for (const part of link.path.split("/").slice(1)) {
      const key = part.replaceAll("~1", "/").replaceAll("~0", "~");
      displayed = (displayed as Record<string, unknown>)[key];
      if (key === "docJson") displayed = JSON.parse(displayed as string);
    }
    if (link.range) {
      const { start, length } = link.range;
      expect(typeof displayed).toBe("string");
      const text = displayed as string;
      expect(start + length).toBeLessThanOrEqual(text.length);
      return text.slice(start, start + length);
    }
    if (link.path === "") return (displayed as { title: string }).title;
    const node = displayed as { type: string; children: { type: string; text: string }[] };
    expect(node.type).toBe("link");
    expect(node.children.every(child => child.type === "text")).toBe(true);
    return node.children.map(child => child.text).join("");
  });
}
