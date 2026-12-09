import { getRecentPosts } from "@/lib/blog";
import MarketInsightsList from "./MarketInsightsList";

/**
 * Server wrapper: dohvaća 3 najnovija posta (Supabase, lokalni fallback)
 * i prosljeđuje ih klijentskoj prezentacijskoj komponenti (motion animacije).
 */
const MarketInsights = async () => {
  const posts = await getRecentPosts(3);
  return <MarketInsightsList posts={posts} />;
};

export default MarketInsights;
