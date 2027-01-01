import React from "react";
import { notFound } from "next/navigation";
import { getProducts, getProductBySlug } from "@/lib/data-access";
import { JsonLd } from "@/components/layoutComponents/json-ld";
import { categoryData } from "@/lib/structured-data";
import { ProductDetailInteractive } from "@/components/productComponents/product-detail-interactive";

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const product = await getProductBySlug(resolvedParams.slug);
  
  if (!product) {
    return { title: "Product Not Found" };
  }
  
  return {
    title: `${product.name} in Pakistan`,
    description: product.description,
  };
}

export default async function ProductPage({ params }) {
  const resolvedParams = await params;
  const product = await getProductBySlug(resolvedParams.slug);
  const allProducts = await getProducts();

  if (!product) {
    notFound();
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      <JsonLd data={categoryData(product)} />
      <ProductDetailInteractive key={product.id} product={product} allProducts={allProducts} />
    </div>
  );
}
