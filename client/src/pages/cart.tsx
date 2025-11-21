import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { apiRequest } from "@/lib/queryClient";
import type { Cart, ProductWithVendor } from "@shared/schema";

export default function CartPage() {
  const queryClient = useQueryClient();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  
  // In a real app, get userId from auth context
  const userId = 1;

  const { data: cartItems, isLoading } = useQuery<(Cart & { product: ProductWithVendor })[]>({
    queryKey: ["/api/cart", userId],
  });

  const updateQuantityMutation = useMutation({
    mutationFn: ({ productId, quantity }: { productId: number; quantity: number }) =>
      apiRequest("PATCH", `/api/cart/${userId}/${productId}`, { quantity }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart", userId] });
    },
  });

  const removeItemMutation = useMutation({
    mutationFn: (productId: number) =>
      apiRequest("DELETE", `/api/cart/${userId}/${productId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart", userId] });
    },
  });

  const clearCartMutation = useMutation({
    mutationFn: () => apiRequest("DELETE", `/api/cart/${userId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart", userId] });
    },
  });

  const subtotal = cartItems?.reduce((sum, item) => 
    sum + (parseFloat(item.product.price) * item.quantity), 0
  ) || 0;
  const shipping = subtotal > 50 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleQuantityChange = (productId: number, newQuantity: number) => {
    if (newQuantity > 0) {
      updateQuantityMutation.mutate({ productId, quantity: newQuantity });
    }
  };

  const handleRemoveItem = (productId: number) => {
    removeItemMutation.mutate(productId);
  };

  const handleCheckout = () => {
    setIsCheckingOut(true);
    // Implement checkout logic
    setTimeout(() => {
      setIsCheckingOut(false);
      alert("Checkout functionality would be implemented here!");
    }, 2000);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Shopping Cart</h1>
          {cartItems && cartItems.length > 0 && (
            <Button 
              variant="outline" 
              onClick={() => clearCartMutation.mutate()}
              className="mt-4 lg:mt-0"
            >
              <i className="fas fa-trash mr-2"></i>
              Clear Cart
            </Button>
          )}
        </div>

        {!cartItems || cartItems.length === 0 ? (
          <div className="text-center py-16">
            <div className="glass rounded-lg p-12 max-w-md mx-auto">
              <i className="fas fa-shopping-cart text-6xl text-gray-400 mb-6"></i>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Your cart is empty</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">Start shopping to add items to your cart!</p>
              <Button onClick={() => window.location.href = "/"}>
                <i className="fas fa-arrow-left mr-2"></i>
                Continue Shopping
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <Card key={item.id} className="glass border-0 shadow-lg">
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
                      <div className="flex-shrink-0">
                        <img 
                          src={item.product.imageUrl || "https://via.placeholder.com/150x150"} 
                          alt={item.product.name}
                          className="w-full sm:w-24 h-24 object-cover rounded-lg"
                        />
                      </div>
                      
                      <div className="flex-1 space-y-3">
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white line-clamp-2">
                            {item.product.name}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            by {item.product.vendor.businessName}
                          </p>
                          {item.product.vendor.verified && (
                            <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 mt-1">
                              <i className="fas fa-check-circle mr-1"></i>
                              Verified
                            </Badge>
                          )}
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
                          <div className="flex items-center space-x-4">
                            <span className="text-lg font-bold text-green-600">
                              ${item.product.price}
                            </span>
                            {item.product.originalPrice && (
                              <span className="text-sm text-gray-500 line-through">
                                ${item.product.originalPrice}
                              </span>
                            )}
                          </div>

                          <div className="flex items-center space-x-3">
                            <div className="flex items-center border rounded-lg">
                              <button 
                                onClick={() => handleQuantityChange(item.productId, item.quantity - 1)}
                                className="px-3 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-l-lg"
                                disabled={updateQuantityMutation.isPending}
                              >
                                <i className="fas fa-minus text-sm"></i>
                              </button>
                              <span className="px-4 py-1 border-x bg-white dark:bg-gray-800 text-center min-w-[3rem]">
                                {item.quantity}
                              </span>
                              <button 
                                onClick={() => handleQuantityChange(item.productId, item.quantity + 1)}
                                className="px-3 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-r-lg"
                                disabled={updateQuantityMutation.isPending || item.quantity >= (item.product.stock || 0)}
                              >
                                <i className="fas fa-plus text-sm"></i>
                              </button>
                            </div>

                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleRemoveItem(item.productId)}
                              disabled={removeItemMutation.isPending}
                              className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900"
                            >
                              <i className="fas fa-trash"></i>
                            </Button>
                          </div>
                        </div>

                        <div className="text-right">
                          <span className="text-lg font-semibold text-gray-900 dark:text-white">
                            ${(parseFloat(item.product.price) * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="glass border-0 shadow-lg sticky top-6">
                <CardHeader>
                  <CardTitle className="text-gray-900 dark:text-white">Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
                    <span className="font-semibold text-gray-900 dark:text-white">${subtotal.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Shipping</span>
                    <div className="text-right">
                      {shipping === 0 ? (
                        <div>
                          <span className="font-semibold text-green-600">FREE</span>
                          <div className="text-xs text-green-600">Orders over $50</div>
                        </div>
                      ) : (
                        <span className="font-semibold text-gray-900 dark:text-white">${shipping.toFixed(2)}</span>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Tax</span>
                    <span className="font-semibold text-gray-900 dark:text-white">${tax.toFixed(2)}</span>
                  </div>
                  
                  <div className="border-t pt-4">
                    <div className="flex justify-between text-lg">
                      <span className="font-bold text-gray-900 dark:text-white">Total</span>
                      <span className="font-bold text-gray-900 dark:text-white">${total.toFixed(2)}</span>
                    </div>
                  </div>

                  {subtotal < 50 && (
                    <div className="bg-blue-50 dark:bg-blue-900 p-3 rounded-lg">
                      <p className="text-sm text-blue-800 dark:text-blue-200">
                        <i className="fas fa-info-circle mr-2"></i>
                        Add ${(50 - subtotal).toFixed(2)} more for free shipping!
                      </p>
                    </div>
                  )}

                  <Button 
                    className="w-full py-3 text-lg font-semibold"
                    onClick={handleCheckout}
                    disabled={isCheckingOut}
                  >
                    {isCheckingOut ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Processing...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-credit-card mr-2"></i>
                        Proceed to Checkout
                      </>
                    )}
                  </Button>

                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" className="py-2">
                      <i className="fas fa-heart mr-2"></i>
                      Save for Later
                    </Button>
                    <Button variant="outline" className="py-2">
                      <i className="fas fa-share-alt mr-2"></i>
                      Share Cart
                    </Button>
                  </div>

                  {/* Trust Badges */}
                  <div className="space-y-2 pt-4 border-t">
                    <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                      <i className="fas fa-shield-alt text-green-500"></i>
                      <span>Secure 256-bit SSL encryption</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                      <i className="fas fa-undo text-blue-500"></i>
                      <span>30-day return policy</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                      <i className="fas fa-truck text-purple-500"></i>
                      <span>Fast & reliable delivery</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}