import { db } from "./db";
import { users, categories, vendors, products } from "@shared/schema";

async function seed() {
  console.log("🌱 Seeding database...");

  // Seed categories
  const categoryData = [
    { name: "Clothing & Apparel", slug: "clothing-apparel", isSpecialized: false, icon: "fas fa-tshirt", sortOrder: 1 },
    { name: "Electronics", slug: "electronics", isSpecialized: false, icon: "fas fa-laptop", sortOrder: 2 },
    { name: "Home & Kitchen", slug: "home-kitchen", isSpecialized: false, icon: "fas fa-home", sortOrder: 3 },
    { name: "Sports & Leisure", slug: "sports-leisure", isSpecialized: false, icon: "fas fa-dumbbell", sortOrder: 4 },
    { name: "Automotive", slug: "automotive", isSpecialized: false, icon: "fas fa-car", sortOrder: 5 },
    { name: "Beauty & Care", slug: "beauty-care", isSpecialized: false, icon: "fas fa-spa", sortOrder: 6 },
    { name: "Jewelry", slug: "jewelry", isSpecialized: false, icon: "fas fa-gem", sortOrder: 7 },
    { name: "Toys & Games", slug: "toys-games", isSpecialized: false, icon: "fas fa-gamepad", sortOrder: 8 },
    { name: "Pet Supplies", slug: "pet-supplies", isSpecialized: true, icon: "fas fa-dog", sortOrder: 9 },
    { name: "Business & Industrial", slug: "business-industrial", isSpecialized: true, icon: "fas fa-industry", sortOrder: 10 },
    { name: "Music Instruments", slug: "music-instruments", isSpecialized: true, icon: "fas fa-guitar", sortOrder: 11 },
    { name: "Mobile & Computers", slug: "mobile-computers", isSpecialized: true, icon: "fas fa-mobile-alt", sortOrder: 12 },
    { name: "Stationery", slug: "stationery", isSpecialized: true, icon: "fas fa-pencil-alt", sortOrder: 13 },
    { name: "Groceries", slug: "groceries", isSpecialized: true, icon: "fas fa-shopping-basket", sortOrder: 14 },
    { name: "Health & Body", slug: "health-body", isSpecialized: true, icon: "fas fa-heartbeat", sortOrder: 15 },
    { name: "Farm & Fresh", slug: "farm-fresh", isSpecialized: true, icon: "fas fa-seedling", sortOrder: 16 },
  ];

  const insertedCategories = await db.insert(categories).values(categoryData).returning();
  console.log(`✅ Created ${insertedCategories.length} categories`);

  // Create demo users
  const userData = [
    { username: "vendor1", email: "vendor1@example.com", password: "hashed_password", firstName: "Tech", lastName: "Vendor", isVendor: true },
    { username: "vendor2", email: "vendor2@example.com", password: "hashed_password", firstName: "Fashion", lastName: "Hub", isVendor: true },
    { username: "vendor3", email: "vendor3@example.com", password: "hashed_password", firstName: "Home", lastName: "Goods", isVendor: true },
    { username: "vendor4", email: "vendor4@example.com", password: "hashed_password", firstName: "Sport", lastName: "Zone", isVendor: true },
    { username: "vendor5", email: "vendor5@example.com", password: "hashed_password", firstName: "Auto", lastName: "Parts", isVendor: true },
    { username: "vendor6", email: "vendor6@example.com", password: "hashed_password", firstName: "Beauty", lastName: "Palace", isVendor: true },
  ];

  const insertedUsers = await db.insert(users).values(userData).returning();
  console.log(`✅ Created ${insertedUsers.length} users`);

  // Create vendors
  const vendorData = [
    { userId: insertedUsers[0].id, businessName: "TechVendor", verified: true, rating: "4.8", totalSales: 1250 },
    { userId: insertedUsers[1].id, businessName: "FashionHub", verified: true, rating: "4.6", totalSales: 890 },
    { userId: insertedUsers[2].id, businessName: "HomeGoods", verified: true, rating: "4.7", totalSales: 650 },
    { userId: insertedUsers[3].id, businessName: "SportZone", verified: true, rating: "4.5", totalSales: 430 },
    { userId: insertedUsers[4].id, businessName: "AutoParts Pro", verified: true, rating: "4.9", totalSales: 320 },
    { userId: insertedUsers[5].id, businessName: "Beauty Palace", verified: true, rating: "4.4", totalSales: 780 },
  ];

  const insertedVendors = await db.insert(vendors).values(vendorData).returning();
  console.log(`✅ Created ${insertedVendors.length} vendors`);

  // Create products
  const productData = [
    // Electronics
    { name: "Premium Wireless Headphones", vendorId: insertedVendors[0].id, categoryId: insertedCategories[1].id, price: "89.99", originalPrice: "129.99", rating: "4.5", reviewCount: 2127, isTopSeller: true, imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" },
    { name: "Smart Fitness Watch", vendorId: insertedVendors[0].id, categoryId: insertedCategories[1].id, price: "199.99", originalPrice: "299.99", rating: "4.8", reviewCount: 1834, isTopSeller: true, imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" },
    { name: "Latest Smartphone Pro", vendorId: insertedVendors[0].id, categoryId: insertedCategories[1].id, price: "699.99", originalPrice: "899.99", rating: "4.9", reviewCount: 3456, isTopSeller: true, imageUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" },
    { name: "Gaming Laptop Pro", vendorId: insertedVendors[0].id, categoryId: insertedCategories[1].id, price: "1299.99", originalPrice: "1599.99", rating: "4.7", reviewCount: 1234, isFeatured: true, imageUrl: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" },
    { name: "Professional DSLR", vendorId: insertedVendors[0].id, categoryId: insertedCategories[1].id, price: "899.99", originalPrice: "1199.99", rating: "4.6", reviewCount: 834, isFeatured: true, imageUrl: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" },
    { name: "4K Smart TV", vendorId: insertedVendors[0].id, categoryId: insertedCategories[1].id, price: "649.99", originalPrice: "899.99", rating: "4.4", reviewCount: 956, isFeatured: true, imageUrl: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" },

    // Clothing & Apparel
    { name: "Premium Business Suit", vendorId: insertedVendors[1].id, categoryId: insertedCategories[0].id, price: "299.99", originalPrice: "399.99", rating: "4.7", reviewCount: 456, isTopSeller: false, imageUrl: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" },
    { name: "Elegant Summer Dress", vendorId: insertedVendors[1].id, categoryId: insertedCategories[0].id, price: "89.99", originalPrice: "129.99", rating: "4.8", reviewCount: 723, isNewArrival: true, imageUrl: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" },
    { name: "Designer Handbag", vendorId: insertedVendors[1].id, categoryId: insertedCategories[0].id, price: "159.99", originalPrice: "229.99", rating: "4.6", reviewCount: 341, isTopSeller: false, imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" },
    { name: "Classic Denim Jeans", vendorId: insertedVendors[1].id, categoryId: insertedCategories[0].id, price: "79.99", originalPrice: "119.99", rating: "4.5", reviewCount: 892, isNewArrival: true, imageUrl: "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" },

    // Sports & Leisure
    { name: "Athletic Running Shoes", vendorId: insertedVendors[3].id, categoryId: insertedCategories[3].id, price: "129.99", originalPrice: "179.99", rating: "4.6", reviewCount: 1234, isTopSeller: true, imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" },

    // Home & Kitchen
    { name: "Smart Coffee Maker", vendorId: insertedVendors[2].id, categoryId: insertedCategories[2].id, price: "249.99", originalPrice: "329.99", rating: "4.7", reviewCount: 890, isTopSeller: true, imageUrl: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" },
    { name: "LED Desk Lamp", vendorId: insertedVendors[2].id, categoryId: insertedCategories[2].id, price: "79.99", originalPrice: "119.99", rating: "4.5", reviewCount: 650, isTopSeller: true, imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" },
    { name: "Modern 3-Seat Sofa", vendorId: insertedVendors[2].id, categoryId: insertedCategories[2].id, price: "899.99", originalPrice: "1199.99", rating: "4.8", reviewCount: 445, isFeatured: true, imageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" },
    { name: "Dining Table Set", vendorId: insertedVendors[2].id, categoryId: insertedCategories[2].id, price: "1199.99", originalPrice: "1599.99", rating: "4.6", reviewCount: 328, isFeatured: true, imageUrl: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" },

    // Jewelry
    { name: "Luxury Watch", vendorId: insertedVendors[5].id, categoryId: insertedCategories[6].id, price: "449.99", originalPrice: "599.99", rating: "4.9", reviewCount: 234, isFeatured: true, imageUrl: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" },
  ];

  const insertedProducts = await db.insert(products).values(productData.map(p => ({
    ...p,
    stock: Math.floor(Math.random() * 100) + 10,
    status: "active" as const
  }))).returning();
  
  console.log(`✅ Created ${insertedProducts.length} products`);
  console.log("🎉 Database seeded successfully!");
}

seed().catch(console.error);