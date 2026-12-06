import type { Metadata, Viewport } from "next";
import Wrapped from "../components/wrapped";

const title = "hendo ’26";
const description = "A year of building, wrapped.";

// Next replaces the layout's openGraph/twitter objects rather than merging
// them, so both are spelled out in full here.
export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/hendo-26",
    siteName: "hendo.buzz",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
};

// Let the page colour run behind the notch and home indicator.
export const viewport: Viewport = { viewportFit: "cover" };

export default function Hendo26Page() {
  return <Wrapped />;
}
