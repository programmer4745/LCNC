const User = require("../models/User");
const Project = require("../models/Project");

exports.matchUsers = async (req, res) => {
  try {

    const { projectId } = req.params;

    const project = await Project.findById(projectId);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    const requiredSkills = project.requiredSkills;

    const matchedUsers = await User.find({
      skills: { $in: requiredSkills }
    }).select("name email skills");

    res.json({
      project,
      matchedUsers
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};