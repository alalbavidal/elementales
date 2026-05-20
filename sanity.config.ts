import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { product } from "./app/sanity/schemas/product";

export default defineConfig({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  title: "Elementales",
  basePath: "/studio",
  plugins: [structureTool()],
  schema: {
    types: [product],
  },
});
