import React from "react";
import Link from "next/link";
import Image from "next/image";
import { getProducts } from "@/lib/data-access";
import { modelLabel, modelSlug } from "@/lib/products";
import { ModelImage } from "@/components/productComponents/model-image";

export const metadata = {
  title: "Products",
  description:
    "Explore our range of analytical instruments for metals and minerals: OES spectrometers, XRF, carbon-sulfur and ONH analyzers, spare parts and reference materials.",
};

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="py-12 md:py-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Our Products
          </h1>
          <div className="w-20 h-1 bg-accent mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-slate-600">
            Analytical instruments from Wuxi Jinyibo Instrument Technology, with
            installation, training, spare parts and service from our Lahore team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="group flex h-full"
            >
              <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group-hover:border-primary/30 flex flex-col w-full">
                <div className="relative h-56 w-full overflow-hidden flex-shrink-0">
                  <div className="absolute inset-0 flex items-center justify-center p-6">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h2 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-primary transition-colors">
                    {product.name}
                  </h2>
                  <p className="text-slate-600 text-sm flex-grow mb-6 line-clamp-3">
                    {product.description}
                  </p>

                  <div className="mt-auto">
                    {product.models.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {product.models.slice(0, 3).map((model) => (
                          <span
                            key={model.name}
                            className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded"
                          >
                            {model.name}
                          </span>
                        ))}
                        {product.models.length > 3 && (
                          <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded">
                            +{product.models.length - 3} more
                          </span>
                        )}
                      </div>
                    )}
                    <span className="inline-flex items-center text-sm font-semibold text-accent group-hover:text-primary transition-colors">
                      View Details
                      <svg
                        className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 text-center mt-20 mb-12">
          All Models
        </h2>
        <div className="space-y-14">
          {products.map((product) => (
            <section key={product.id}>
              <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-6">
                {product.name}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {product.models.map((model) => (
                  <Link
                    key={model.name}
                    href={`/products/${product.slug}/${modelSlug(model)}`}
                    className="group flex flex-col bg-white rounded-xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-lg hover:border-primary/30 transition-all duration-300"
                  >
                    <div className="relative h-36 md:h-48 flex items-center justify-center border-b border-slate-50">
                      <ModelImage
                        src={model.image}
                        alt={`${product.name} ${model.name}`}
                        sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                        className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4">
                      <h4 className="font-bold text-slate-900 group-hover:text-primary transition-colors">
                        {modelLabel(product, model)}
                      </h4>
                      <p className="text-sm text-slate-600 mt-1">
                        {model.tagline}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
