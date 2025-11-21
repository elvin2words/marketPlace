import { 
  users, categories, vendors, products, orders, orderItems, reviews, wishlists, cart,
  type User, type InsertUser,
  type Category, type InsertCategory,
  type Vendor, type InsertVendor, type VendorWithStats,
  type Product, type InsertProduct,
  type Order, type InsertOrder, type OrderWithItems,
  type OrderItem, type InsertOrderItem,
  type Review, type InsertReview,
  type Wishlist, type InsertWishlist,
  type Cart, type InsertCart,
  type ProductWithVendor
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, asc, and, or, ilike, sql, count } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: number, user: Partial<InsertUser>): Promise<User>;

  // Category operations
  getCategories(): Promise<Category[]>;
  getCategoriesByType(isSpecialized: boolean): Promise<Category[]>;
  createCategory(category: InsertCategory): Promise<Category>;

  // Vendor operations
  getVendors(): Promise<Vendor[]>;
  getVendor(id: number): Promise<Vendor | undefined>;
  getVendorWithStats(id: number): Promise<VendorWithStats | undefined>;
  createVendor(vendor: InsertVendor): Promise<Vendor>;
  updateVendor(id: number, vendor: Partial<InsertVendor>): Promise<Vendor>;

  // Product operations
  getProducts(): Promise<ProductWithVendor[]>;
  getProduct(id: number): Promise<ProductWithVendor | undefined>;
  getProductsByCategory(categoryId: number): Promise<ProductWithVendor[]>;
  getProductsByVendor(vendorId: number): Promise<ProductWithVendor[]>;
  getTopSellerProducts(): Promise<ProductWithVendor[]>;
  getFeaturedProducts(): Promise<ProductWithVendor[]>;
  getNewArrivalProducts(): Promise<ProductWithVendor[]>;
  searchProducts(query: string): Promise<ProductWithVendor[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: number, product: Partial<InsertProduct>): Promise<Product>;

  // Order operations
  getOrders(userId?: number): Promise<OrderWithItems[]>;
  getOrder(id: number): Promise<OrderWithItems | undefined>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrderStatus(id: number, status: string): Promise<Order>;

  // Cart operations
  getCart(userId: number): Promise<(Cart & { product: ProductWithVendor })[]>;
  addToCart(cartItem: InsertCart): Promise<Cart>;
  updateCartQuantity(userId: number, productId: number, quantity: number): Promise<Cart>;
  removeFromCart(userId: number, productId: number): Promise<void>;
  clearCart(userId: number): Promise<void>;

  // Wishlist operations
  getWishlist(userId: number): Promise<(Wishlist & { product: ProductWithVendor })[]>;
  addToWishlist(wishlistItem: InsertWishlist): Promise<Wishlist>;
  removeFromWishlist(userId: number, productId: number): Promise<void>;

  // Review operations
  getProductReviews(productId: number): Promise<(Review & { user: User })[]>;
  createReview(review: InsertReview): Promise<Review>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async updateUser(id: number, updateData: Partial<InsertUser>): Promise<User> {
    const [user] = await db
      .update(users)
      .set({ ...updateData, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async getCategories(): Promise<Category[]> {
    return await db.select().from(categories).orderBy(asc(categories.sortOrder), asc(categories.name));
  }

  async getCategoriesByType(isSpecialized: boolean): Promise<Category[]> {
    return await db
      .select()
      .from(categories)
      .where(eq(categories.isSpecialized, isSpecialized))
      .orderBy(asc(categories.sortOrder), asc(categories.name));
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const [category] = await db.insert(categories).values(insertCategory).returning();
    return category;
  }

  async getVendors(): Promise<Vendor[]> {
    return await db.select().from(vendors).orderBy(desc(vendors.verified), desc(vendors.rating));
  }

  async getVendor(id: number): Promise<Vendor | undefined> {
    const [vendor] = await db.select().from(vendors).where(eq(vendors.id, id));
    return vendor || undefined;
  }

  async getVendorWithStats(id: number): Promise<VendorWithStats | undefined> {
    const [result] = await db
      .select({
        ...vendors,
        totalProducts: count(products.id),
        totalOrders: sql<number>`COALESCE(SUM(${orderItems.quantity}), 0)`,
        avgRating: sql<number>`COALESCE(AVG(${reviews.rating}), 0)`
      })
      .from(vendors)
      .leftJoin(products, eq(vendors.id, products.vendorId))
      .leftJoin(orderItems, eq(products.id, orderItems.productId))
      .leftJoin(reviews, eq(products.id, reviews.productId))
      .where(eq(vendors.id, id))
      .groupBy(vendors.id);
    
    return result as VendorWithStats || undefined;
  }

  async createVendor(insertVendor: InsertVendor): Promise<Vendor> {
    const [vendor] = await db.insert(vendors).values(insertVendor).returning();
    return vendor;
  }

  async updateVendor(id: number, updateData: Partial<InsertVendor>): Promise<Vendor> {
    const [vendor] = await db
      .update(vendors)
      .set({ ...updateData, updatedAt: new Date() })
      .where(eq(vendors.id, id))
      .returning();
    return vendor;
  }

  async getProducts(): Promise<ProductWithVendor[]> {
    const result = await db
      .select()
      .from(products)
      .innerJoin(vendors, eq(products.vendorId, vendors.id))
      .innerJoin(categories, eq(products.categoryId, categories.id))
      .orderBy(desc(products.createdAt));
    
    return result.map(row => ({
      ...row.products,
      vendor: row.vendors,
      category: row.categories
    }));
  }

  async getProduct(id: number): Promise<ProductWithVendor | undefined> {
    const result = await db
      .select()
      .from(products)
      .innerJoin(vendors, eq(products.vendorId, vendors.id))
      .innerJoin(categories, eq(products.categoryId, categories.id))
      .where(eq(products.id, id));
    
    if (result.length === 0) return undefined;
    
    const row = result[0];
    return {
      ...row.products,
      vendor: row.vendors,
      category: row.categories
    };
  }

  async getProductsByCategory(categoryId: number): Promise<ProductWithVendor[]> {
    const result = await db
      .select()
      .from(products)
      .innerJoin(vendors, eq(products.vendorId, vendors.id))
      .innerJoin(categories, eq(products.categoryId, categories.id))
      .where(eq(products.categoryId, categoryId))
      .orderBy(desc(products.rating));
    
    return result.map(row => ({
      ...row.products,
      vendor: row.vendors,
      category: row.categories
    }));
  }

  async getProductsByVendor(vendorId: number): Promise<ProductWithVendor[]> {
    const result = await db
      .select()
      .from(products)
      .innerJoin(vendors, eq(products.vendorId, vendors.id))
      .innerJoin(categories, eq(products.categoryId, categories.id))
      .where(eq(products.vendorId, vendorId))
      .orderBy(desc(products.createdAt));
    
    return result.map(row => ({
      ...row.products,
      vendor: row.vendors,
      category: row.categories
    }));
  }

  async getTopSellerProducts(): Promise<ProductWithVendor[]> {
    const result = await db
      .select()
      .from(products)
      .innerJoin(vendors, eq(products.vendorId, vendors.id))
      .innerJoin(categories, eq(products.categoryId, categories.id))
      .where(eq(products.isTopSeller, true))
      .orderBy(desc(products.rating));
    
    return result.map(row => ({
      ...row.products,
      vendor: row.vendors,
      category: row.categories
    }));
  }

  async getFeaturedProducts(): Promise<ProductWithVendor[]> {
    const result = await db
      .select()
      .from(products)
      .innerJoin(vendors, eq(products.vendorId, vendors.id))
      .innerJoin(categories, eq(products.categoryId, categories.id))
      .where(eq(products.isFeatured, true))
      .orderBy(desc(products.rating));
    
    return result.map(row => ({
      ...row.products,
      vendor: row.vendors,
      category: row.categories
    }));
  }

  async getNewArrivalProducts(): Promise<ProductWithVendor[]> {
    const result = await db
      .select()
      .from(products)
      .innerJoin(vendors, eq(products.vendorId, vendors.id))
      .innerJoin(categories, eq(products.categoryId, categories.id))
      .where(eq(products.isNewArrival, true))
      .orderBy(desc(products.createdAt));
    
    return result.map(row => ({
      ...row.products,
      vendor: row.vendors,
      category: row.categories
    }));
  }

  async searchProducts(query: string): Promise<ProductWithVendor[]> {
    const result = await db
      .select()
      .from(products)
      .innerJoin(vendors, eq(products.vendorId, vendors.id))
      .innerJoin(categories, eq(products.categoryId, categories.id))
      .where(
        or(
          ilike(products.name, `%${query}%`),
          ilike(products.description, `%${query}%`),
          ilike(categories.name, `%${query}%`)
        )
      )
      .orderBy(desc(products.rating));
    
    return result.map(row => ({
      ...row.products,
      vendor: row.vendors,
      category: row.categories
    }));
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const [product] = await db.insert(products).values(insertProduct).returning();
    return product;
  }

  async updateProduct(id: number, updateData: Partial<InsertProduct>): Promise<Product> {
    const [product] = await db
      .update(products)
      .set({ ...updateData, updatedAt: new Date() })
      .where(eq(products.id, id))
      .returning();
    return product;
  }

  async getOrders(userId?: number): Promise<OrderWithItems[]> {
    let query = db
      .select()
      .from(orders)
      .leftJoin(orderItems, eq(orders.id, orderItems.orderId))
      .leftJoin(products, eq(orderItems.productId, products.id));
    
    if (userId) {
      query = query.where(eq(orders.userId, userId));
    }
    
    const result = await query.orderBy(desc(orders.createdAt));
    
    // Group order items by order
    const ordersMap = new Map<number, OrderWithItems>();
    
    result.forEach(row => {
      if (!ordersMap.has(row.orders.id)) {
        ordersMap.set(row.orders.id, {
          ...row.orders,
          items: []
        });
      }
      
      if (row.order_items && row.products) {
        ordersMap.get(row.orders.id)!.items.push({
          ...row.order_items,
          product: row.products
        });
      }
    });
    
    return Array.from(ordersMap.values());
  }

  async getOrder(id: number): Promise<OrderWithItems | undefined> {
    const result = await db
      .select()
      .from(orders)
      .leftJoin(orderItems, eq(orders.id, orderItems.orderId))
      .leftJoin(products, eq(orderItems.productId, products.id))
      .where(eq(orders.id, id));
    
    if (result.length === 0) return undefined;
    
    const orderData = result[0].orders;
    const items = result
      .filter(row => row.order_items && row.products)
      .map(row => ({
        ...row.order_items!,
        product: row.products!
      }));
    
    return {
      ...orderData,
      items
    };
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const [order] = await db.insert(orders).values(insertOrder).returning();
    return order;
  }

  async updateOrderStatus(id: number, status: string): Promise<Order> {
    const [order] = await db
      .update(orders)
      .set({ status, updatedAt: new Date() })
      .where(eq(orders.id, id))
      .returning();
    return order;
  }

  async getCart(userId: number): Promise<(Cart & { product: ProductWithVendor })[]> {
    const result = await db
      .select()
      .from(cart)
      .innerJoin(products, eq(cart.productId, products.id))
      .innerJoin(vendors, eq(products.vendorId, vendors.id))
      .innerJoin(categories, eq(products.categoryId, categories.id))
      .where(eq(cart.userId, userId));
    
    return result.map(row => ({
      ...row.cart,
      product: {
        ...row.products,
        vendor: row.vendors,
        category: row.categories
      }
    }));
  }

  async addToCart(cartItem: InsertCart): Promise<Cart> {
    // Check if item already exists in cart
    const existing = await db
      .select()
      .from(cart)
      .where(and(eq(cart.userId, cartItem.userId), eq(cart.productId, cartItem.productId)));
    
    if (existing.length > 0) {
      // Update quantity
      const [updated] = await db
        .update(cart)
        .set({ quantity: existing[0].quantity + cartItem.quantity })
        .where(and(eq(cart.userId, cartItem.userId), eq(cart.productId, cartItem.productId)))
        .returning();
      return updated;
    } else {
      // Insert new item
      const [newItem] = await db.insert(cart).values(cartItem).returning();
      return newItem;
    }
  }

  async updateCartQuantity(userId: number, productId: number, quantity: number): Promise<Cart> {
    const [updated] = await db
      .update(cart)
      .set({ quantity })
      .where(and(eq(cart.userId, userId), eq(cart.productId, productId)))
      .returning();
    return updated;
  }

  async removeFromCart(userId: number, productId: number): Promise<void> {
    await db
      .delete(cart)
      .where(and(eq(cart.userId, userId), eq(cart.productId, productId)));
  }

  async clearCart(userId: number): Promise<void> {
    await db.delete(cart).where(eq(cart.userId, userId));
  }

  async getWishlist(userId: number): Promise<(Wishlist & { product: ProductWithVendor })[]> {
    const result = await db
      .select()
      .from(wishlists)
      .innerJoin(products, eq(wishlists.productId, products.id))
      .innerJoin(vendors, eq(products.vendorId, vendors.id))
      .innerJoin(categories, eq(products.categoryId, categories.id))
      .where(eq(wishlists.userId, userId));
    
    return result.map(row => ({
      ...row.wishlists,
      product: {
        ...row.products,
        vendor: row.vendors,
        category: row.categories
      }
    }));
  }

  async addToWishlist(wishlistItem: InsertWishlist): Promise<Wishlist> {
    const [item] = await db.insert(wishlists).values(wishlistItem).returning();
    return item;
  }

  async removeFromWishlist(userId: number, productId: number): Promise<void> {
    await db
      .delete(wishlists)
      .where(and(eq(wishlists.userId, userId), eq(wishlists.productId, productId)));
  }

  async getProductReviews(productId: number): Promise<(Review & { user: User })[]> {
    const result = await db
      .select()
      .from(reviews)
      .innerJoin(users, eq(reviews.userId, users.id))
      .where(eq(reviews.productId, productId))
      .orderBy(desc(reviews.createdAt));
    
    return result.map(row => ({
      ...row.reviews,
      user: row.users
    }));
  }

  async createReview(insertReview: InsertReview): Promise<Review> {
    const [review] = await db.insert(reviews).values(insertReview).returning();
    return review;
  }
}

export const storage = new DatabaseStorage();
