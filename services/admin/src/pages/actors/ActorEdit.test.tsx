import { type Actor } from "@liexp/io/lib/http/Actor.js";
import { ActorArb } from "@liexp/test/lib/arbitrary/Actor.arbitrary.js";
import { fc } from "@liexp/test/lib/index.js";
import { screen, waitFor } from "@testing-library/react";
import { describe, expect, vi } from "vitest";
import { adminTest } from "../../../test/adminTest.js";
import { transformActor } from "./ActorCreate.js";
import ActorEdit from "./ActorEdit.js";

vi.mock("@liexp/ui/lib/client/admin/MediaAPI.js", async (importOriginal) => {
  const actual = (await importOriginal()) as Record<string, unknown>;
  const TE = await import("fp-ts/lib/TaskEither.js");

  // Deterministic stand-in for the S3 signed-URL round trip.
  const uploadImages =
    () => (_resource: string, resourceId: string, files: { file: File }[]) =>
      TE.right(
        files.map((f) => ({
          type: f.file.type,
          location: `https://example.com/${resourceId}/${f.file.name}`,
        })),
      );

  return { ...actual, uploadImages };
});

const sampleActor = (): Actor => fc.sample(ActorArb, 1)[0];

type FormRecord = Parameters<ReturnType<typeof transformActor>>[1];

const form = (data: Record<string, unknown>): FormRecord =>
  ({ id: "actor-id", ...data }) as FormRecord;

describe("ActorEdit", () => {
  describe("Container structure", () => {
    adminTest("should render the TabbedForm", async ({ render }) => {
      await render(<ActorEdit />, {
        resource: "actors",
        record: sampleActor(),
      });
      await waitFor(() => {
        expect(document.querySelector(".tabbed-form")).toBeInTheDocument();
      });
    });

    adminTest(
      "should render the EditToolbar save button",
      async ({ render }) => {
        await render(<ActorEdit />, {
          resource: "actors",
          record: sampleActor(),
        });
        await waitFor(() => {
          expect(
            screen.getByRole("button", { name: /save/i }),
          ).toBeInTheDocument();
        });
      },
    );

    adminTest("should render the fullName input", async ({ render }) => {
      await render(<ActorEdit />, {
        resource: "actors",
        record: sampleActor(),
      });
      await waitFor(() => {
        expect(
          document.querySelector('input[name="fullName"]'),
        ).toBeInTheDocument();
      });
    });

    adminTest("should render the Avatar tab", async ({ render }) => {
      await render(<ActorEdit />, {
        resource: "actors",
        record: sampleActor(),
      });
      await waitFor(() => {
        expect(
          screen.getByRole("tab", { name: /avatar/i }),
        ).toBeInTheDocument();
      });
    });
  });

  /**
   * Acceptance (HOM-1933): editing an actor that has no avatar must not issue
   * POST /v1/media — the avatar transform used to invent a media record with no
   * URL or type, and the failed request blocked the actor PUT.
   */
  describe("transformActor — actor without an avatar", () => {
    adminTest("should not create a media record", async ({ mocks }) => {
      const data = transformActor(mocks.dataProvider as never);

      const result = await data(
        "actor-id",
        form({ fullName: "Verify Edited" }),
      );

      expect(mocks.dataProvider.create).not.toHaveBeenCalledWith(
        "media",
        expect.anything(),
      );
      expect(result.avatar).toBeUndefined();
      expect(result.fullName).toBe("Verify Edited");
      expect(result.id).toBe("actor-id");
    });
  });
});
