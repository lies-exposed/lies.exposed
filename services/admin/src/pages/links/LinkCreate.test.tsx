import { LinkCreate } from "@liexp/ui/lib/components/admin/links/AdminLinks.js";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect } from "vitest";
import { adminTest } from "../../../test/adminTest.js";

describe("LinkCreate", () => {
  adminTest(
    "renders a status select defaulting to DRAFT",
    async ({ render }) => {
      await render(<LinkCreate />);

      await waitFor(() => {
        expect(screen.getByLabelText(/status/i)).toBeInTheDocument();
      });
      // MUI Select renders a combobox div displaying the selected value
      expect(
        screen.getByRole("combobox", { name: /status/i }),
      ).toHaveTextContent("DRAFT");
    },
  );

  adminTest(
    "submits the form with status in the create payload",
    async ({ render, mocks }) => {
      mocks.dataProvider.create.mockResolvedValue({
        data: { id: "new-link-id" },
      });
      const user = userEvent.setup();
      await render(<LinkCreate />);

      const urlInput = await screen.findByRole("textbox", { name: /url/i });
      await user.type(urlInput, "http://127.0.0.1:14020/about");

      const saveButton = await screen.findByRole("button", { name: /save/i });
      await user.click(saveButton);

      await waitFor(() => {
        expect(mocks.dataProvider.create).toHaveBeenCalledWith(
          "links",
          expect.objectContaining({
            data: expect.objectContaining({
              url: "http://127.0.0.1:14020/about",
              status: "DRAFT",
            }),
          }),
        );
      });
    },
  );
});
