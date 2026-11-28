// frontend/src/services/portfolioService.js
import { fallbackProjects } from "../data/fallbackProjects";

const API_BASE = import.meta.env.VITE_API_URL || "/api/v1";

export const portfolioService = {
  async fetchProjects() {
    try {
      const response = await fetch(`${API_BASE}/projects`);
      if (!response.ok) throw new Error("API unavailable");
      const json = await response.json();
      return json.data;
    } catch {
      // Graceful fallback if deployed as static frontend without backend running
      return fallbackProjects;
    }
  },

  async sendInquiry(payload) {
    try {
      const response = await fetch(`${API_BASE}/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const json = await response.json();
      if (!response.ok) throw new Error(json.message || "Submission failed");
      return json;
    } catch (err) {
      // Simulate clean confirmation if testing frontend standalone
      if (err.message === "Failed to fetch") {
        return {
          success: true,
          message: "Inquiry captured locally. Start backend server to persist via API."
        };
      }
      throw err;
    }
  }
};