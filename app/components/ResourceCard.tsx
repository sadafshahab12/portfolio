import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { DigitalProduct } from "../types";
import Link from "next/link";

interface ProductCardProps {
  product: DigitalProduct;
}

const ResourceCard: React.FC<ProductCardProps> = ({ product }) => {
  const getBadgeColor = (type: string) => {
    switch (type) {
      case "Code":
        return "bg-blue-100 text-blue-700";
      case "Template":
        return "bg-purple-100 text-purple-700";
      case "PDF":
        return "bg-red-100 text-red-700";
      case "Course":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full group"
    >
      <Link
        href={`/products/${product.id}`}
        className="block relative aspect-4/3 overflow-hidden"
      >
        <div className="absolute top-4 left-4 z-10 flex gap-2">
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${getBadgeColor(
              product.type
            )}`}
          >
            {product.type}
          </span>
          {product.skillLevel === "Beginner" && (
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide bg-yellow-100 text-yellow-700">
              Beginner
            </span>
          )}
        </div>

        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
        />

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <span className="bg-white text-gray-900 px-6 py-2 rounded-full font-bold text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 flex items-center">
            View Details <ArrowRight size={16} className="ml-2" />
          </span>
        </div>
      </Link>

      <div className="p-6 flex flex-col grow">
        <h3 className="text-xl font-bold text-gray-900 mb-2 leading-tight group-hover:text-blue-600 transition-colors">
          <Link href={`/products/${product.id}`}>{product.title}</Link>
        </h3>
        <p className="text-gray-600 text-sm mb-6 grow line-clamp-3">
          {product.subtitle}
        </p>

        <div className="flex items-center justify-between pt-6 border-t border-gray-50 mt-auto">
          <div className="text-2xl font-bold text-gray-900">
            {product.price}
          </div>
          <Link
            href={`/products/${product.id}`}
            className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors flex items-center"
          >
            Learn more <ArrowRight size={16} className="ml-1" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ResourceCard;
