import tsconfigPaths from "vite-tsconfig-paths";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [tsconfigPaths()],
  test: {
    include: ["**/*.{test,spec,e2e-spec}.ts"],
    clearMocks: true,
    reporters: ["verbose"],
    outputFile: "coverage/junit.xml",
    coverage: {
      provider: "v8",
      include: ["src/app.ts", "src/lib", "src/app"],
    },
  },
});
