import { getAllBlogPosts } from "@/data/blogPosts";

// Current published pages, including provisional legal/feedback URLs.
// Sitemap inclusion does not select a preferred legal URL or canonical policy.
export const publishedPaths = [
  "/",
  "/about-us/",
  "/services/",
  "/calculator/",
  "/contact-us/",
  "/forms/",
  "/apply-now/",
  "/client-referral/",
  "/blog/",
  "/accelerate-financial-privacy-policy/",
  "/accelerate-loans-privacy-policy/",
  "/privacy-policies/",
  "/privacy-policy/",
  ...getAllBlogPosts().map((post) => `/blog/${post.slug}/`),
];
