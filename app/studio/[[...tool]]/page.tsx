import { metadata, viewport } from "next-sanity/studio";
import Studio from "./_studio";

export { metadata, viewport };

export default function StudioPage() {
  return <Studio />;
}
