import { portfolioBusinessService } from "../services/portfolioBusinessService.js";

export const portfolioController = {
  listProjects(req, res, next) {
    try {
      const { category } = req.query;
      const projects = portfolioBusinessService.getAllProjects(category);
      res.status(200).json({ success: true, count: projects.length, data: projects });
    } catch (err) {
      next(err);
    }
  },

  getProject(req, res, next) {
    try {
      const project = portfolioBusinessService.getProjectDetails(req.params.id);
      res.status(200).json({ success: true, data: project });
    } catch (err) {
      next(err);
    }
  },

  submitInquiry(req, res, next) {
    try {
      const saved = portfolioBusinessService.createClientInquiry(req.body);
      res.status(201).json({
        success: true,
        message: "Inquiry logged. We will respond within 24 hours.",
        data: saved
      });
    } catch (err) {
      next(err);
    }
  }
};