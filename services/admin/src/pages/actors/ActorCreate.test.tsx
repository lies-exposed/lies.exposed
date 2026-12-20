import { type Actor } from "@liexp/io/lib/http/Actor.js";
import { ActorArb } from "@liexp/test/lib/arbitrary/Actor.arbitrary.js";
import { fc } from "@liexp/test/lib/index.js";
import { screen, waitFor } from "@testing-library/react";
import { describe, expect, vi } from "vitest";
import { adminTest } from "../../../test/adminTest.js";
import ActorCreate, { transformActor } from "./ActorCreate.js";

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

// ---------------------------------------------------------------------------
// Test data
// ---------------------------------------------------------------------------

const sampleActor = (): Actor => fc.sample(ActorArb, 1)[0];

/** Form payload as react-admin hands it to a transform — an id is required. */
type FormRecord = Parameters<ReturnType<typeof transformActor>>[1];

const form = (data: Record<string, unknown>): FormRecord =>
  ({ id: "actor-id", ...data }) as FormRecord;

describe("ActorCreate", () => {
  describe("Container structure", () => {
    adminTest("should render the Create container", async ({ render }) => {
      await render(<ActorCreate />, {
        resource: "actors",
        record: sampleActor(),
      });
      await waitFor(() => {
        expect(screen.getByTestId("create-actor-form")).toBeInTheDocument();
      });
    });

    adminTest("should render the fullName input", async ({ render }) => {
      await render(<ActorCreate />, {
        resource: "actors",
        record: sampleActor(),
      });
      await waitFor(() => {
        expect(
          screen
            .getByTestId("create-actor-form")
            .querySelector('input[name="fullName"]'),
        ).toBeInTheDocument();
      });
    });

    adminTest("should render the avatar upload input", async ({ render }) => {
      await render(<ActorCreate />, {
        resource: "actors",
        record: sampleActor(),
      });
      await waitFor(() => {
        expect(
          screen.getByTestId("reference-media-input-with-upload"),
        ).toBeInTheDocument();
      });
    });

    adminTest("should render the _from SelectInput", async ({ render }) => {
      await render(<ActorCreate />, {
        resource: "actors",
        record: sampleActor(),
      });
      await waitFor(() => {
        expect(
          screen
            .getByTestId("create-actor-form")
            .querySelector('input[name="_from"]'),
        ).toBeInTheDocument();
      });
    });
  });

  /**
   * Acceptance (HOM-1933): saving an actor without an avatar must not create a
   * media record. The regression was a media POST carrying no URL or type.
   */
  describe("transformActor — avatar resolution", () => {
    adminTest(
      "should not create a media record when no avatar is set",
      async ({ mocks }) => {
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
      },
    );

    adminTest("should keep an existing avatar id", async ({ mocks }) => {
      const data = transformActor(mocks.dataProvider as never);
      const avatarId = sampleActor().id;

      const result = await data(
        "actor-id",
        form({
          fullName: "Verify Edited",
          avatar: avatarId,
        }),
      );

      expect(mocks.dataProvider.create).not.toHaveBeenCalled();
      expect(result.avatar).toBe(avatarId);
    });

    adminTest(
      "should unwrap an avatar object holding an id",
      async ({ mocks }) => {
        const data = transformActor(mocks.dataProvider as never);
        const avatarId = sampleActor().id;

        const result = await data(
          "actor-id",
          form({
            fullName: "Verify Edited",
            avatar: { id: avatarId, thumbnail: "https://example.com/a.jpg" },
          }),
        );

        expect(mocks.dataProvider.create).not.toHaveBeenCalled();
        expect(result.avatar).toBe(avatarId);
      },
    );

    adminTest(
      "should create a media record for an uploaded file",
      async ({ mocks }) => {
        mocks.dataProvider.create.mockResolvedValue({
          data: { id: "media-1" },
        });
        const data = transformActor(mocks.dataProvider as never);

        const file = new File(["a"], "avatar.jpg", { type: "image/jpeg" });
        const result = await data(
          "actor-id",
          form({
            fullName: "Verify Edited",
            avatar: { rawFile: file },
          }),
        );

        expect(mocks.dataProvider.create).toHaveBeenCalledWith("media", {
          data: expect.objectContaining({
            type: "image/jpeg",
            label: "Verify Edited",
            description: "Verify Edited",
            events: [],
            links: [],
            keywords: [],
            areas: [],
          }),
        });
        expect(result.avatar).toBe("media-1");
      },
    );

    adminTest("should carry over new group memberships", async ({ mocks }) => {
      const data = transformActor(mocks.dataProvider as never);

      const result = await data(
        "actor-id",
        form({
          fullName: "Verify Edited",
          memberIn: ["group-1"],
          newMemberIn: [{ group: "group-2" }],
        }),
      );

      expect(result.memberIn).toEqual([
        "group-1",
        expect.objectContaining({ group: "group-2" }),
      ]);
    });

    adminTest(
      "should clear endDate on an open-ended membership",
      async ({ mocks }) => {
        const data = transformActor(mocks.dataProvider as never);

        const result = await data(
          "actor-id",
          form({
            fullName: "Verify Edited",
            newMemberIn: [{ group: "group-2", endDate: "" }],
          }),
        );

        expect(result.memberIn).toEqual([
          expect.objectContaining({ endDate: undefined }),
        ]);
      },
    );

    adminTest(
      "should pass wikipedia-sourced actors through untouched",
      async ({ mocks }) => {
        const data = transformActor(mocks.dataProvider as never);

        const result = await data(
          "actor-id",
          form({
            _from: "wikipedia",
            search: "some person",
          }),
        );

        // The wikipedia branch returns the record untouched — no id rewriting.
        expect(result).toEqual({
          id: "actor-id",
          _from: "wikipedia",
          search: "some person",
        });
        expect(mocks.dataProvider.create).not.toHaveBeenCalled();
      },
    );
  });
});
