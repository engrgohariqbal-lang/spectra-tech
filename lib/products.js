export const modelSlug = (model) =>
  model.name.toLowerCase().replace(/\s+/g, "-");

export const modelLabel = (product, model) =>
  product.slug === "crms-consumables" ? model.name : `Model ${model.name}`;

export const modelTitle = (product, model) =>
  product.slug === "crms-consumables"
    ? model.name
    : `${product.name} ${model.name}`;

export const hasSpecs = (model) => Object.keys(model?.specs ?? {}).length > 0;
