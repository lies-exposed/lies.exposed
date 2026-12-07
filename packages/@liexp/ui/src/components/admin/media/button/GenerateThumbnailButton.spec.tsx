import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import { DataProviderContext } from "../../../../context/DataProviderContext.js";
import {
  AdminContext,
  Form,
  RecordContextProvider,
} from "../../react-admin.js";
import { GenerateThumbnailButton } from "./GenerateThumbnailButton.js";

const thumbnails = [
  "https://example.s3.amazonaws.com/media/a-thumb-1.jpg",
  "https://example.s3.amazonaws.com/media/a-thumb-2.jpg",
  "https://example.s3.amazonaws.com/media/a-thumb-3.jpg",
];

const record = {
  id: "88ba3a94-8e3f-4b67-8ba8-4289c35e9f30",
  type: "image/jpeg",
  location: "https://example.s3.amazonaws.com/media/a.jpg",
  thumbnail: thumbnails[0],
  extra: {
    thumbnailWidth: 300,
    thumbnailHeight: 200,
    needRegenerateThumbnail: false,
    thumbnails,
  },
};

const setup = (rec: typeof record = record) => {
  const apiProvider = {
    update: vi.fn(() => Promise.resolve({ data: rec })),
    post: vi.fn(() => Promise.resolve({ data: rec })),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } as any;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const authProvider: any = {
    checkAuth: () => Promise.resolve(),
    checkError: () => Promise.resolve(),
    getPermissions: () => Promise.resolve([]),
  };

  render(
    <AdminContext dataProvider={apiProvider} authProvider={authProvider}>
      <DataProviderContext.Provider value={apiProvider}>
        <RecordContextProvider value={rec}>
          <Form defaultValues={rec as Record<string, unknown>}>
            <GenerateThumbnailButton source="thumbnail" />
          </Form>
        </RecordContextProvider>
      </DataProviderContext.Provider>
    </AdminContext>,
  );

  return { apiProvider };
};

describe("GenerateThumbnailButton", () => {
  test("opens a dialog with a visible title and one image per thumbnail", async () => {
    setup();

    await userEvent.click(
      screen.getByRole("button", { name: "Pick a thumbnail (3)" }),
    );

    expect(
      screen.getByRole("heading", { name: "Pick the thumbnail" }),
    ).toBeTruthy();

    const images = screen.getAllByRole("img", { name: "Thumbnail option" });
    expect(images).toHaveLength(3);
    expect(images.map((img) => img.getAttribute("src"))).toEqual(thumbnails);
  });

  test("updates the media with the selected thumbnail on confirm", async () => {
    const { apiProvider } = setup();

    await userEvent.click(
      screen.getByRole("button", { name: "Pick a thumbnail (3)" }),
    );

    const images = screen.getAllByRole("img", { name: "Thumbnail option" });
    await userEvent.click(images[1]);
    await userEvent.click(
      screen.getByRole("button", { name: "Use the thumbnail" }),
    );

    expect(apiProvider.update).toHaveBeenCalledWith(
      "media",
      expect.objectContaining({
        id: record.id,
        data: expect.objectContaining({ thumbnail: thumbnails[1] }),
      }),
    );
  });

  test("falls back to a placeholder when a thumbnail image fails to load", async () => {
    setup();

    await userEvent.click(
      screen.getByRole("button", { name: "Pick a thumbnail (3)" }),
    );

    const images = screen.getAllByRole("img", { name: "Thumbnail option" });
    images.forEach((img) => fireEvent.error(img));

    expect(screen.getAllByText("Unavailable")).toHaveLength(3);
  });
});
