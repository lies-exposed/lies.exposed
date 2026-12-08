import type fs from "fs";
import { vi } from "vitest";
import { type DeepMockProxy, mock } from "vitest-mock-extended";

export const fsMock: DeepMockProxy<typeof fs> = mock({
  existsSync: vi.fn().mockReturnValue(true),
  mkdirSync: vi.fn().mockReturnValue(undefined),
  readFileSync: vi.fn().mockReturnValue("{}"),
  writeFileSync: vi.fn().mockReturnValue(undefined),
  statSync: vi
    .fn()
    .mockReturnValue({ mtime: new Date(Date.now() - 48 * 60 * 60 * 1000) }),
});
