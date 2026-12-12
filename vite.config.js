import { defineConfig } from "vite";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        index: "index.html",
        catalog: "catalog.html",
        detail: "detail.html",
        checkout: "checkout.html",
        collection: "collection.html"
      }
    }
  }
});
