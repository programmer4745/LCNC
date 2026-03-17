const Project = require("../models/Project");

exports.createProject = async (req, res) => {
  try {

    const { title, description, requiredSkills } = req.body;

    const project = await Project.create({
      title,
      description,
      requiredSkills,
      createdBy: req.userId
    });

    res.status(201).json(project);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.getProjects = async (req, res) => {
  try {

    const projects = await Project.find().populate("createdBy", "name email");

    res.json(projects);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};