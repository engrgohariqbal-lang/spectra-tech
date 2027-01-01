import React from "react";
import { notFound } from "next/navigation";
import { getProducts, getProductBySlug } from "@/lib/data-access";
import { modelTitle } from "@/lib/products";
import { JsonLd } from "@/components/layoutComponents/json-ld";
import { modelData } from "@/lib/structured-data";
import { ProductDetailInteractive } from "@/components/productComponents/product-detail-interactive";

export async function generateStaticParams() {
  const products = await getProducts();
  const params = [];
  
  for (const product of products) {
    if (product.models && product.models.length > 0) {
      for (const model of product.models) {
        params.push({
          slug: product.slug,
          modelSlug: model.name.toLowerCase().replace(/\s+/g, "-"),
        });
      }
    }
  }
  
  return params;
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const product = await getProductBySlug(resolvedParams.slug);
  
  if (!product) {
    return { title: "Product Not Found" };
  }

  const activeModel = product.models?.find(
    (m) => m.name.toLowerCase().replace(/\s+/g, "-") === resolvedParams.modelSlug
  );

  if (!activeModel) {
    return { title: "Model Not Found" };
  }
  
  return {
    title: `${modelTitle(product, activeModel)} in Pakistan`,
    description: activeModel.description || product.description,
  };
}

export default async function ModelPage({ params }) {
  const resolvedParams = await params;
  const product = await getProductBySlug(resolvedParams.slug);
  const allProducts = await getProducts();

  if (!product) {
    notFound();
  }

  const activeModel = product.models?.find(
    (m) => m.name.toLowerCase().replace(/\s+/g, "-") === resolvedParams.modelSlug
  );

  if (!activeModel) {
    notFound();
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      <JsonLd data={modelData(product, activeModel)} />
      <ProductDetailInteractive 
        key={`${product.id}-${resolvedParams.modelSlug}`} 
        product={product} 
        allProducts={allProducts} 
        modelSlug={resolvedParams.modelSlug} 
      />
    </div>
  );
}
