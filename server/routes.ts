import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { contactFormSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = contactFormSchema.parse(req.body);
      
      const contact = await storage.createContact({
        name: validatedData.name,
        email: validatedData.email,
        message: validatedData.message,
      });

      console.log("CONTACT SUBMISSION:", {
        id: contact.id,
        name: contact.name,
        email: contact.email,
        message: contact.message,
        timestamp: new Date().toISOString(),
      });

      return res.status(200).json({ 
        ok: true, 
        message: "Message received successfully" 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(422).json({ 
          error: "Validation failed", 
          details: error.errors 
        });
      }
      
      console.error("Contact form error:", error);
      return res.status(500).json({ 
        error: "Failed to process message" 
      });
    }
  });

  app.get("/api/contact", async (_req, res) => {
    try {
      const contacts = await storage.getContacts();
      return res.status(200).json(contacts);
    } catch (error) {
      console.error("Error fetching contacts:", error);
      return res.status(500).json({ error: "Failed to fetch contacts" });
    }
  });

  return httpServer;
}
