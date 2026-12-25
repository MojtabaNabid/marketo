import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

import { paths } from "./src/constants/paths";

// https://vite.dev/config/
export default defineConfig({ 
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: "serve",
  },
  plugins: [react()],
  resolve: {
    alias: {
      ...paths.reduce(
        (acc, cur) => ({
          ...acc,
          [cur]: `/${cur === "src" ? cur : "src/" + cur}`,
        }),
        "",
      ),
    },
  },
});
