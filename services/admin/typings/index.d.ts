/// <reference types="@testing-library/jest-dom" />

// jest-dom ships both jest and vitest matcher augmentations. The vitest one
// extends `vitest`'s `Assertion<T>`, so reference it explicitly to make the
// matchers visible to `expect` imported from "vitest" in src/**.
/// <reference types="@testing-library/jest-dom/vitest" />

declare namespace NodeJS {
  interface ProcessEnv {
    readonly WEB_URL: string;
  }
}
