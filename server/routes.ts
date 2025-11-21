import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Categories endpoints
  app.get("/api/categories", async (req, res) => {
    try {
      const categories = await storage.getCategories();
      res.json(categories);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch categories" });
    }
  });

  app.get("/api/categories/general", async (req, res) => {
    try {
      const categories = await storage.getCategoriesByType(false);
      res.json(categories);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch general categories" });
    }
  });

  app.get("/api/categories/specialized", async (req, res) => {
    try {
      const categories = await storage.getCategoriesByType(true);
      res.json(categories);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch specialized categories" });
    }
  });

  // Products endpoints
  app.get("/api/products", async (req, res) => {
    try {
      const products = await storage.getProducts();
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  app.get("/api/products/top-sellers", async (req, res) => {
    try {
      const products = await storage.getTopSellerProducts();
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch top seller products" });
    }
  });

  app.get("/api/products/featured", async (req, res) => {
    try {
      const products = await storage.getFeaturedProducts();
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch featured products" });
    }
  });

  app.get("/api/products/new-arrivals", async (req, res) => {
    try {
      const products = await storage.getNewArrivalProducts();
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch new arrival products" });
    }
  });

  app.get("/api/products/category/:categoryId", async (req, res) => {
    try {
      const categoryId = parseInt(req.params.categoryId);
      if (isNaN(categoryId)) {
        return res.status(400).json({ error: "Invalid category ID" });
      }
      const products = await storage.getProductsByCategory(categoryId);
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch products by category" });
    }
  });

  app.get("/api/products/search", async (req, res) => {
    try {
      const query = req.query.q as string;
      if (!query) {
        return res.status(400).json({ error: "Search query is required" });
      }
      const products = await storage.searchProducts(query);
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: "Failed to search products" });
    }
  });

  // Vendors endpoints
  app.get("/api/vendors", async (req, res) => {
    try {
      const vendors = await storage.getVendors();
      res.json(vendors);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch vendors" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
