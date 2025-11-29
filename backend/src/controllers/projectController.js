const prisma = require('../config/database');

// Get All Projects
exports.getAllProjects = async (req, res) => {
  try {
    const projects = await prisma.project.findMany({
      where: { status: 'active' },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ projects });
  } catch (error) {
    console.error('Get Projects Error:', error);
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
};

// Get Single Project
exports.getProjectById = async (req, res) => {
  try {
    const { id } = req.params;

    const project = await prisma.project.findUnique({
      where: { id },
    });

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    res.json({ project });
  } catch (error) {
    console.error('Get Project Error:', error);
    res.status(500).json({ error: 'Failed to fetch project' });
  }
};

// Create Project (Admin)
exports.createProject = async (req, res) => {
  try {
    const { title, description, type, co2Reduced, pricePerTon, image } = req.body;

    const project = await prisma.project.create({
      data: { title, description, type, co2Reduced, pricePerTon, image },
    });

    res.status(201).json({ message: 'Project created successfully', project });
  } catch (error) {
    console.error('Create Project Error:', error);
    res.status(500).json({ error: 'Failed to create project' });
  }
};
