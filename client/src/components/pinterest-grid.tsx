import { useState, useEffect, useRef } from "react";
import type { ProductWithVendor } from "@shared/schema";
import ProductCard from "./product-card";

interface PinterestGridProps {
  products: ProductWithVendor[];
  columns?: number;
  gap?: number;
}

export default function PinterestGrid({ products, columns = 4, gap = 16 }: PinterestGridProps) {
  const [columnHeights, setColumnHeights] = useState<number[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize column heights
    setColumnHeights(new Array(columns).fill(0));
  }, [columns]);

  useEffect(() => {
    // Responsive columns based on screen size
    const updateColumns = () => {
      if (!containerRef.current) return;
      
      const width = containerRef.current.offsetWidth;
      let newColumns = columns;
      
      if (width < 640) newColumns = 1;      // mobile
      else if (width < 768) newColumns = 2; // small tablet
      else if (width < 1024) newColumns = 3; // tablet
      else if (width < 1280) newColumns = 4; // laptop
      else newColumns = 5;                   // desktop
      
      setColumnHeights(new Array(newColumns).fill(0));
    };

    updateColumns();
    window.addEventListener('resize', updateColumns);
    return () => window.removeEventListener('resize', updateColumns);
  }, [columns]);

  const getShortestColumnIndex = () => {
    return columnHeights.indexOf(Math.min(...columnHeights));
  };

  const assignProductToColumn = (productIndex: number) => {
    const columnIndex = getShortestColumnIndex();
    const estimatedHeight = 280 + Math.random() * 100; // Estimated card height with variation
    
    setColumnHeights(prev => {
      const newHeights = [...prev];
      newHeights[columnIndex] += estimatedHeight + gap;
      return newHeights;
    });
    
    return columnIndex;
  };

  const columnsCount = columnHeights.length;
  const columnWidth = `calc(${100 / columnsCount}% - ${gap * (columnsCount - 1) / columnsCount}px)`;

  return (
    <div 
      ref={containerRef}
      className="relative w-full"
      style={{ minHeight: Math.max(...columnHeights) }}
    >
      {products.map((product, index) => {
        const columnIndex = assignProductToColumn(index);
        const left = `calc(${(columnIndex * 100) / columnsCount}% + ${columnIndex * gap}px)`;
        
        // Calculate top position based on previous items in the same column
        const itemsInSameColumn = products.slice(0, index).filter((_, i) => assignProductToColumn(i) === columnIndex);
        const top = itemsInSameColumn.length * (280 + gap);

        return (
          <div
            key={product.id}
            className="absolute transition-all duration-300 hover:z-10"
            style={{
              left,
              top: `${top}px`,
              width: columnWidth,
            }}
          >
            <div className="transform hover:scale-105 transition-transform duration-300">
              <ProductCard product={product} />
            </div>
          </div>
        );
      })}
    </div>
  );
}