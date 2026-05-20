import { createClient } from "@sanity/client";

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  token: process.env.SANITY_API_TOKEN,
  apiVersion: "2024-01-01",
  useCdn: false,
});

const products = await client.fetch('*[_type == "product"]{name, slug, price, available}');
console.log(`Found ${products.length} products:`);
console.log(JSON.stringify(products, null, 2));
