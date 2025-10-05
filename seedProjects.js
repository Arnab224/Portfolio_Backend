require("dotenv").config();
const mongoose = require("mongoose");
const Project = require("./models/Project");
const { projectsData } = require("../Portfolio_frontend/src/data/projects");

const MONGO_URI = process.env.MONGO_URI || process.env.MONGODB_URI;

const importData = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ MongoDB connected");

    const cleanedData = projectsData.map(({ _id, ...rest }) => rest);

    await Project.deleteMany();
    await Project.insertMany(cleanedData);

    console.log("✅ Projects imported successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error importing data:", error.message);
    process.exit(1);
  }
};

importData();