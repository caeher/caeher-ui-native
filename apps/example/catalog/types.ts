import type { ComponentType } from "react";

export type CatalogCategory =
  | "Fundaciones"
  | "Átomos"
  | "Formularios"
  | "Capas"
  | "Caeher"
  | "IA";

export type CatalogStatus = "ready" | "pending";

export type CatalogEntry = {
  slug: string;
  title: string;
  description: string;
  category: CatalogCategory;
  status: CatalogStatus;
  Demo?: ComponentType;
};

export const CATALOG_CATEGORIES: CatalogCategory[] = [
  "Fundaciones",
  "Átomos",
  "Formularios",
  "Capas",
  "Caeher",
  "IA",
];