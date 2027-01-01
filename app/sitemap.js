import { getProducts } from "@/lib/data-access";
import { modelSlug } from "@/lib/products";
import { solutionsData } from "@/lib/data/solutions";
import { applicationsData } from "@/lib/data/applications";

export default async function sitemap() {
  const baseUrl = "https://www.spectratechsolution.com";

  const staticRoutes = [
    "",
    "/about",
    "/products",
    "/application",
    "/solutions",
    "/service",
    "/video",
    "/contact",
    "/privacy-policy",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));

  const products = await getProducts();

  const productRoutes = products.map((product) => ({
    url: `${baseUrl}/products/${product.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const modelRoutes = products.flatMap((product) =>
    product.models.map((model) => ({
      url: `${baseUrl}/products/${product.slug}/${modelSlug(model)}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    })),
  );

  const detailRoutes = [
    ...solutionsData.map((item) => `/solutions/${item.slug}`),
    ...applicationsData.map((item) => `/application/${item.slug}`),
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...productRoutes, ...modelRoutes, ...detailRoutes];
}
