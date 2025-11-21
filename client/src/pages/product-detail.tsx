import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ARViewer from "@/components/ar-viewer";
import type { ProductWithVendor, Review, User } from "@shared/schema";

export default function ProductDetail() {
  const [, params] = useRoute("/product/:id");
  const productId = params?.id ? parseInt(params.id) : null;
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [showARViewer, setShowARViewer] = useState(false);

  const { data: product, isLoading } = useQuery<ProductWithVendor>({
    queryKey: ["/api/products", productId],
    enabled: !!productId,
  });

  const { data: reviews } = useQuery<(Review & { user: User })[]>({
    queryKey: ["/api/products", productId, "reviews"],
    enabled: !!productId,
  });

  const { data: relatedProducts } = useQuery<ProductWithVendor[]>({
    queryKey: ["/api/products/category", product?.categoryId],
    enabled: !!product?.categoryId,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Product Not Found</h1>
          <Button onClick={() => window.history.back()}>Go Back</Button>
        </div>
      </div>
    );
  }

  const images = product.images && product.images.length > 0 ? product.images : [product.imageUrl].filter(Boolean);
  const hasDiscount = product.originalPrice && parseFloat(product.originalPrice) > parseFloat(product.price);
  const discountPercent = hasDiscount ? 
    Math.round(((parseFloat(product.originalPrice!) - parseFloat(product.price)) / parseFloat(product.originalPrice!)) * 100) : 0;

  const renderStars = (rating: string | null) => {
    if (!rating) return null;
    
    const ratingNum = parseFloat(rating);
    const fullStars = Math.floor(ratingNum);
    const hasHalfStar = ratingNum % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    return (
      <div className="flex items-center text-yellow-500">
        {Array.from({ length: fullStars }).map((_, i) => (
          <i key={`full-${i}`} className="fas fa-star"></i>
        ))}
        {hasHalfStar && <i className="fas fa-star-half-alt"></i>}
        {Array.from({ length: emptyStars }).map((_, i) => (
          <i key={`empty-${i}`} className="far fa-star"></i>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 mb-6">
          <a href="/" className="hover:text-primary-600">Home</a>
          <i className="fas fa-chevron-right text-xs"></i>
          <a href="#" className="hover:text-primary-600">{product.category.name}</a>
          <i className="fas fa-chevron-right text-xs"></i>
          <span className="text-gray-900 dark:text-white truncate">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg">
              <img 
                src={images[selectedImage] || "https://via.placeholder.com/600x600"} 
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square bg-white dark:bg-gray-800 rounded-lg overflow-hidden ${
                      selectedImage === index ? 'ring-2 ring-primary-600' : ''
                    }`}
                  >
                    <img 
                      src={image} 
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                {product.isTopSeller && (
                  <Badge className="bg-red-500 text-white">🔥 Best Seller</Badge>
                )}
                {product.isNewArrival && (
                  <Badge className="bg-green-500 text-white">✨ New</Badge>
                )}
                {product.isFeatured && (
                  <Badge className="bg-purple-500 text-white">⭐ Featured</Badge>
                )}
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">{product.name}</h1>
              
              <div className="flex items-center space-x-4 mb-4">
                {renderStars(product.rating)}
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  ({product.reviewCount?.toLocaleString() || 0} reviews)
                </span>
              </div>

              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center space-x-2">
                  <span className="text-3xl font-bold text-green-600">${product.price}</span>
                  {hasDiscount && (
                    <>
                      <span className="text-xl text-gray-500 line-through">${product.originalPrice}</span>
                      <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
                        {discountPercent}% OFF
                      </Badge>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Vendor Info */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">Sold by {product.vendor.businessName}</h3>
                  <div className="flex items-center space-x-2 mt-1">
                    {product.vendor.verified && (
                      <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                        <i className="fas fa-check-circle mr-1"></i>
                        Verified
                      </Badge>
                    )}
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Rating: {product.vendor.rating || "N/A"}
                    </span>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <i className="fas fa-store mr-2"></i>
                  Visit Store
                </Button>
              </div>
            </div>

            {/* Stock and Quantity */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Stock:</span>
                <Badge variant={product.stock && product.stock > 10 ? "default" : "destructive"}>
                  {product.stock || 0} available
                </Badge>
              </div>

              <div className="flex items-center space-x-4">
                <span className="text-sm font-medium text-gray-900 dark:text-white">Quantity:</span>
                <div className="flex items-center border rounded-lg">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    <i className="fas fa-minus"></i>
                  </button>
                  <span className="px-4 py-2 border-x">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(Math.min(product.stock || 1, quantity + 1))}
                    className="px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    <i className="fas fa-plus"></i>
                  </button>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <Button className="w-full py-3 text-lg font-semibold">
                <i className="fas fa-shopping-cart mr-2"></i>
                Add to Cart - ${(parseFloat(product.price) * quantity).toFixed(2)}
              </Button>
              <div className="grid grid-cols-3 gap-3">
                <Button variant="outline" className="py-3">
                  <i className="fas fa-heart mr-2"></i>
                  Wishlist
                </Button>
                <Button 
                  variant="outline" 
                  className="py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0"
                  onClick={() => setShowARViewer(true)}
                >
                  <i className="fas fa-cube mr-2"></i>
                  View in AR
                </Button>
                <Button variant="outline" className="py-3">
                  <i className="fas fa-share-alt mr-2"></i>
                  Share
                </Button>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                <i className="fas fa-shield-alt text-green-500"></i>
                <span>Secure Payment</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                <i className="fas fa-truck text-blue-500"></i>
                <span>Fast Shipping</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                <i className="fas fa-undo text-purple-500"></i>
                <span>Easy Returns</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                <i className="fas fa-headset text-orange-500"></i>
                <span>24/7 Support</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <Tabs defaultValue="description" className="mb-12">
          <TabsList className="glass border-0 w-full justify-start overflow-x-auto">
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="specifications">Specifications</TabsTrigger>
            <TabsTrigger value="reviews">Reviews ({reviews?.length || 0})</TabsTrigger>
            <TabsTrigger value="shipping">Shipping</TabsTrigger>
          </TabsList>

          <TabsContent value="description" className="mt-6">
            <Card className="glass border-0">
              <CardContent className="p-6">
                <div className="prose dark:prose-invert max-w-none">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {product.description || "No description available for this product."}
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews" className="mt-6">
            <Card className="glass border-0">
              <CardContent className="p-6">
                <div className="space-y-6">
                  {reviews && reviews.length > 0 ? reviews.map((review) => (
                    <div key={review.id} className="border-b pb-6 last:border-b-0">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center space-x-2 mb-2">
                            {renderStars(review.rating.toString())}
                            <span className="font-semibold text-gray-900 dark:text-white">
                              {review.user.firstName} {review.user.lastName}
                            </span>
                          </div>
                          {review.title && (
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">{review.title}</h4>
                          )}
                        </div>
                        <span className="text-sm text-gray-500">
                          {new Date(review.createdAt!).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-gray-700 dark:text-gray-300">{review.content}</p>
                    </div>
                  )) : (
                    <p className="text-center text-gray-500 dark:text-gray-400 py-8">
                      No reviews yet. Be the first to review this product!
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Related Products */}
        {relatedProducts && relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Related Products</h2>
            <div className="mobile-grid">
              {relatedProducts.filter(p => p.id !== product.id).slice(0, 8).map((relatedProduct) => (
                <div key={relatedProduct.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden pinterest-hover">
                  <img 
                    src={relatedProduct.imageUrl || "https://via.placeholder.com/300x200"} 
                    alt={relatedProduct.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-2 line-clamp-2">
                      {relatedProduct.name}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-green-600">${relatedProduct.price}</span>
                      <Button size="sm" variant="outline">
                        View
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}