import { pageMetadata } from "@/lib/seo";
import BlogListContent from "./BlogListContent";

export const metadata = pageMetadata("blog", "hr", {
  title: "Novosti i Blog - Desk&Co | Savjeti za Poduzetnike",
  description:
    "Pročitajte najnovije novosti, savjete i priče iz Desk&Co zajednice. Saznajte više o uredskim prostorima, coworkingu i poslovanju.",
});

export default function BlogPage() {
  return <BlogListContent />;
}
