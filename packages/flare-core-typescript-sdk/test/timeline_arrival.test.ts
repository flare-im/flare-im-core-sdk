import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { TimelineViewState, timelineRowKey } from "../src/generated/api/timeline";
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

  it("refuses a message without its row key", () => {
    expect(() => timelineRowKey({ timelineKey: "" } as never)).toThrow(/timelineKey/);
  });
});
