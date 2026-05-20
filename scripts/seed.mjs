import { createClient } from "@sanity/client";

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  token: process.env.SANITY_API_TOKEN,
  apiVersion: "2024-01-01",
  useCdn: false,
});

const products = [
  {
    _type: "product",
    name: "Salamandra de Fuego",
    slug: { _type: "slug", current: "salamandra-de-fuego" },
    price: 280,
    available: true,
    description:
      "Figura artesanal de salamandra mítica forjada en arcilla de alta temperatura. Detalles pintados a mano con pigmentos cerámicos en tonos ocre y carmesí. Pieza única, firmada.",
  },
  {
    _type: "product",
    name: "Ninfa del Bosque",
    slug: { _type: "slug", current: "ninfa-del-bosque" },
    price: 350,
    available: true,
    description:
      "Escultura de ninfa forestal tallada en madera de cerezo. Acabado con aceites naturales que realzan la veta. Altura 28 cm. Cada pieza presenta variaciones únicas propias de la madera.",
  },
  {
    _type: "product",
    name: "Gólem de Cuarzo",
    slug: { _type: "slug", current: "golem-de-cuarzo" },
    price: 420,
    available: false,
    description:
      "Gólem de cuarzo ahumado y resina epoxi. Integra fragmentos de cristal natural en la armadura. Base de pizarra natural incluida. Peso aproximado 1,2 kg.",
  },
];

async function seed() {
  console.log("Seeding products...");
  for (const product of products) {
    const result = await client.create(product);
    console.log(`Created: ${result.name} (${result._id})`);
  }
  console.log("Done.");
}

seed().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
