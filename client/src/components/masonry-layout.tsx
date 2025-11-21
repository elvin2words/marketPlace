import { useState, useEffect, useRef } from "react";
import type { ProductWithVendor } from "@shared/schema";
import ProductCard from "./product-card";

interface MasonryLayoutProps {
  products: ProductWithVendor[];
  className?: string;
}

export default function MasonryLayout({ products, className = "" }: MasonryLayoutProps) {
  const [columns, setColumns] = useState(4);
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const updateColumns = () => {
      if (!containerRef.current) return;
      
      const width = containerRef.current.offsetWidth;
      let newColumns = 4;
      
      if (width < 640) newColumns = 1;
      else if (width < 768) newColumns = 2;
      else if (width < 1024) newColumns = 3;
      else if (width < 1280) newColumns = 4;
      else newColumns = 5;
      
      setColumns(newColumns);
    };

    updateColumns();
    window.addEventListener('resize', updateColumns);
    return () => window.removeEventListener('resize', updateColumns);
  }, []);

  useEffect(() => {
    // Position items in masonry layout
    const positionItems = () => {
      if (!containerRef.current || itemRefs.current.length === 0) return;

      const columnHeights = new Array(columns).fill(0);
      const gap = 16;
      const columnWidth = (containerRef.current.offsetWidth - gap * (columns - 1)) / columns;

      itemRefs.current.forEach((item, index) => {
        if (!item) return;

        const shortestColumnIndex = columnHeights.indexOf(Math.min(...columnHeights));
        const left = shortestColumnIndex * (columnWidth + gap);
        const top = columnHeights[shortestColumnIndex];

        item.style.position = 'absolute';
        item.style.left = `${left}px`;
        item.style.top = `${top}px`;
        item.style.width = `${columnWidth}px`;
        item.style.transition = 'all 0.3s ease';

        // Update column height
        columnHeights[shortestColumnIndex] += item.offsetHeight + gap;
      });

      // Set container height
      containerRef.current.style.height = `${Math.max(...columnHeights)}px`;
    };

    // Small delay to ensure all images are loaded
    const timer = setTimeout(positionItems, 100);
    return () => clearTimeout(timer);
  }, [products, columns]);

  return (
    <div 
      ref={containerRef}
      className={`relative w-full ${className}`}
      style={{ minHeight: '400px' }}
    >
      {products.map((product, index) => (
        <div
          key={product.id}
          ref={el => itemRefs.current[index] = el}
          className="group"
        >
          <div className="transform hover:scale-105 hover:shadow-2xl transition-all duration-300 hover:z-20 relative">
            <ProductCard product={product} />
          </div>
        </div>
      ))}
    </div>
  );
}