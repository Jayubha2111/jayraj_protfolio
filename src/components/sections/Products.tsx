"use client";
import { products } from "@/data/index";
import { ProjectSection } from "./Projects";

export default function Products() {
  return (
    <ProjectSection
      id="products"
      z={4}
      theme="dark"
      label="Products"
      heading={<>Products I built at <span className="text-gold">Harich Tech</span></>}
      items={products}
    />
  );
}
