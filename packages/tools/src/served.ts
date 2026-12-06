import type { ToolDef } from "./index.ts";
import rows from "./served.json";

/** Tools the Kode runtime implements itself (bins/runtime/src/tools/platform): their schemas, as the runtime
 * serves them, so `scripts/dump-schemas.ts` keeps them in the fixture. Nothing here runs them. */
export const servedTools: ToolDef[] = rows.map((r) => ({
  ...r,
  run: async () => {
    throw new Error(`${r.name}: served by the Kode runtime`);
  },
}));
