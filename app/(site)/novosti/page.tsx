import { pageMetadata } from "@/lib/seo";
import { getAllPosts } from "@/lib/blog";
import BlogListContent from "./BlogListContent";

export const revalidate = 3600;

export const metadata = pageMetadata("blog", "hr", {
  title: "Novosti i Blog - Desk&Co | Savjeti za Poduzetnike",
  description:
    "Pročitajte najnovije novosti, savjete i priče iz Desk&Co zajednice. Saznajte više o uredskim prostorima, coworkingu i poslovanju.",
});

export default async function BlogPage() {
  const posts = await getAllPosts();
  return <BlogListContent posts={posts} />;
}
