import type { MetadataRoute } from "next";

/**
 * This copy of the original BANFF design is for internal review only, so
 * search engines are asked not to index it. The tyre models in it are
 * samples from before the factory catalogue.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
  };
}
