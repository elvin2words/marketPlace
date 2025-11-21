import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { VendorWithStats, ProductWithVendor, OrderWithItems, User, Category } from "@shared/schema";

export default function AdminDashboard() {
  const { data: allVendors } = useQuery<VendorWithStats[]>({
    queryKey: ["/api/admin/vendors"],
  });

  const { data: allUsers } = useQuery<User[]>({
    queryKey: ["/api/admin/users"],
  });

  const { data: allProducts } = useQuery<ProductWithVendor[]>({
    queryKey: ["/api/products"],
  });

  const { data: allOrders } = useQuery<OrderWithItems[]>({
    queryKey: ["/api/admin/orders"],
  });

  const { data: categories } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  // Calculate stats
  const totalRevenue = allOrders?.reduce((sum, order) => sum + parseFloat(order.totalAmount), 0) || 0;
  const pendingOrders = allOrders?.filter(order => order.status === 'pending').length || 0;
  const activeVendors = allVendors?.filter(vendor => vendor.verified).length || 0;
  const totalProducts = allProducts?.length || 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 sm:mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">Manage your marketplace platform</p>
          </div>
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4 mt-4 lg:mt-0 w-full sm:w-auto">
            <Button variant="outline" className="w-full sm:w-auto">
              <i className="fas fa-download mr-2"></i>
              Export Data
            </Button>
            <Button className="w-full sm:w-auto">
              <i className="fas fa-plus mr-2"></i>
              Add Category
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <Card className="glass border-0 shadow-lg">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Revenue</p>
                  <p className="text-xl sm:text-3xl font-bold text-green-600">${totalRevenue.toLocaleString()}</p>
                </div>
                <div className="p-2 sm:p-3 bg-green-100 dark:bg-green-900 rounded-full">
                  <i className="fas fa-dollar-sign text-green-600 dark:text-green-400 text-lg sm:text-xl"></i>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass border-0 shadow-lg">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Vendors</p>
                  <p className="text-xl sm:text-3xl font-bold text-blue-600">{activeVendors}</p>
                </div>
                <div className="p-2 sm:p-3 bg-blue-100 dark:bg-blue-900 rounded-full">
                  <i className="fas fa-store text-blue-600 dark:text-blue-400 text-lg sm:text-xl"></i>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass border-0 shadow-lg">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Products</p>
                  <p className="text-xl sm:text-3xl font-bold text-purple-600">{totalProducts}</p>
                </div>
                <div className="p-2 sm:p-3 bg-purple-100 dark:bg-purple-900 rounded-full">
                  <i className="fas fa-box text-purple-600 dark:text-purple-400 text-lg sm:text-xl"></i>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass border-0 shadow-lg">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending Orders</p>
                  <p className="text-xl sm:text-3xl font-bold text-orange-600">{pendingOrders}</p>
                </div>
                <div className="p-2 sm:p-3 bg-orange-100 dark:bg-orange-900 rounded-full">
                  <i className="fas fa-clock text-orange-600 dark:text-orange-400 text-lg sm:text-xl"></i>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="vendors" className="space-y-6">
          <div className="overflow-x-auto">
            <TabsList className="glass border-0 p-1 min-w-max">
              <TabsTrigger value="vendors" className="px-4 py-2">Vendors</TabsTrigger>
              <TabsTrigger value="users" className="px-4 py-2">Users</TabsTrigger>
              <TabsTrigger value="products" className="px-4 py-2">Products</TabsTrigger>
              <TabsTrigger value="orders" className="px-4 py-2">Orders</TabsTrigger>
              <TabsTrigger value="categories" className="px-4 py-2">Categories</TabsTrigger>
              <TabsTrigger value="analytics" className="px-4 py-2">Analytics</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="vendors" className="space-y-6">
            <Card className="glass border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-gray-900 dark:text-white flex items-center justify-between">
                  <span>Vendor Management</span>
                  <Button size="sm" className="hidden sm:inline-flex">
                    <i className="fas fa-user-plus mr-2"></i>
                    Invite Vendor
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 dark:bg-gray-800 border-b">
                      <tr>
                        <th className="text-left p-4 font-medium text-gray-900 dark:text-white">Business</th>
                        <th className="text-left p-4 font-medium text-gray-900 dark:text-white hidden sm:table-cell">Products</th>
                        <th className="text-left p-4 font-medium text-gray-900 dark:text-white hidden md:table-cell">Sales</th>
                        <th className="text-left p-4 font-medium text-gray-900 dark:text-white">Status</th>
                        <th className="text-left p-4 font-medium text-gray-900 dark:text-white">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {allVendors?.map((vendor) => (
                        <tr key={vendor.id} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                          <td className="p-4">
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white">{vendor.businessName}</div>
                              <div className="text-sm text-gray-600 dark:text-gray-400">
                                Rating: {vendor.avgRating?.toFixed(1) || "N/A"}
                              </div>
                            </div>
                          </td>
                          <td className="p-4 hidden sm:table-cell">
                            <span className="font-medium">{vendor.totalProducts}</span>
                          </td>
                          <td className="p-4 hidden md:table-cell">
                            <span className="font-medium">{vendor.totalOrders}</span>
                          </td>
                          <td className="p-4">
                            <Badge variant={vendor.verified ? "default" : "secondary"}>
                              {vendor.verified ? "Verified" : "Pending"}
                            </Badge>
                          </td>
                          <td className="p-4">
                            <div className="flex space-x-2">
                              <Button size="sm" variant="outline" className="text-xs px-2 py-1">
                                <i className="fas fa-eye mr-1"></i>
                                <span className="hidden sm:inline">View</span>
                              </Button>
                              <Button size="sm" variant="outline" className="text-xs px-2 py-1">
                                <i className="fas fa-edit mr-1"></i>
                                <span className="hidden sm:inline">Edit</span>
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="products" className="space-y-6">
            <Card className="glass border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-gray-900 dark:text-white">Product Oversight</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mobile-grid">
                  {allProducts?.slice(0, 12).map((product) => (
                    <div key={product.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-4 pinterest-hover">
                      <img 
                        src={product.imageUrl || "https://via.placeholder.com/200x150"} 
                        alt={product.name}
                        className="w-full h-32 sm:h-40 object-cover rounded-lg mb-3"
                      />
                      <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-2 line-clamp-2">{product.name}</h3>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-lg font-bold text-green-600">${product.price}</span>
                        <Badge variant={product.stock && product.stock > 10 ? "default" : "destructive"}>
                          {product.stock || 0} in stock
                        </Badge>
                      </div>
                      <div className="text-xs text-gray-600 dark:text-gray-400 mb-3">
                        by {product.vendor.businessName}
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" className="flex-1 text-xs">
                          <i className="fas fa-eye mr-1"></i>
                          View
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1 text-xs">
                          <i className="fas fa-ban mr-1"></i>
                          Moderate
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="categories" className="space-y-6">
            <Card className="glass border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-gray-900 dark:text-white">Category Management</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {categories?.map((category) => (
                    <div key={category.id} className="bg-white dark:bg-gray-800 rounded-lg p-4 border shadow-sm">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <i className={`${category.icon} text-2xl text-primary-600`}></i>
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-white">{category.name}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {category.isSpecialized ? "Specialized" : "General"}
                            </p>
                          </div>
                        </div>
                        <Button size="sm" variant="outline">
                          <i className="fas fa-edit"></i>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="glass border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-gray-900 dark:text-white">Revenue Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-48 sm:h-64 flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-700 dark:to-gray-600 rounded-lg">
                    <div className="text-center">
                      <i className="fas fa-chart-line text-4xl text-blue-500 mb-4"></i>
                      <p className="text-gray-600 dark:text-gray-400">Revenue analytics chart</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-gray-900 dark:text-white">Top Categories</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {categories?.slice(0, 6).map((category, index) => (
                      <div key={category.id} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <span className="font-bold text-gray-900 dark:text-white">#{index + 1}</span>
                          <i className={`${category.icon} text-primary-600`}></i>
                          <span className="text-sm text-gray-600 dark:text-gray-400">{category.name}</span>
                        </div>
                        <span className="font-semibold text-green-600">
                          {Math.floor(Math.random() * 50) + 10} products
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}