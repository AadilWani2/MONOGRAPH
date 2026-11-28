import { projectsRepository } from "../data/projectsRepository.js";

export const portfolioBusinessService = {
  getAllProjects(categoryFilter) {
    const all = projectsRepository.findAll();
    if (!categoryFilter || categoryFilter.toLowerCase() === "all") {
      return all;
    }
    return all.filter((item) =>
      item.category.toLowerCase().includes(categoryFilter.toLowerCase())
    );
  },

  getProjectDetails(id) {
    const project = projectsRepository.findById(id);
    if (!project) {
      const error = new Error("Project not found");
      error.statusCode = 404;
      throw error;
    }
    return project;
  },

  createClientInquiry({ name, email, budget, message }) {
    if (!name || !name.trim() || !email || !email.includes("@")) {
      const error = new Error("Valid name and email address are required.");
      error.statusCode = 400;
      throw error;
    }

    return projectsRepository.saveInquiry({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      budget: budget || "Not specified",
      message: (message || "").trim()
    });
  }
};