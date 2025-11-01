import { connectDB } from "./db.js";
import contactRoutes from "./routes/contacts.js";
import projectRoutes from "./routes/projects.js";
import qualificationRoutes from "./routes/qualifications.js";
import userRoutes from "./routes/users.js";
import dotenv from "dotenv";

dotenv.config();


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, ".env") });

const app = express();
app.use(cors());
app.use(express.json());


if (!process.env.MONGODB_URI) {
  console.error(" MONGODB_URI not found. ");
} else {
  console.log("🔑 MONGODB_URI prefix:", process.env.MONGODB_URI.slice(0, 30) + "…");
}


app.get("/", (_req, res) => {
  res.send("<h1>MyPortfolio API is running</h1><p>Contacts, Projects, Qualifications, Users</p>");
});


import contactRoutes from "./server/routes/contacts.js";
import projectRoutes from "./server/routes/projects.js";
import qualificationRoutes from "./server/routes/qualifications.js";
import userRoutes from "./server/routes/users.js";

app.use("/api/contacts", contactRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/qualifications", qualificationRoutes);
app.use("/api/users", userRoutes);

const PORT = process.env.PORT || 5000;


connectDB(process.env.MONGODB_URI)
  .then(() => app.listen(PORT, () => console.log(`🚀 Server on http://localhost:${PORT}`)))
  .catch((err) => {
    console.error("DB connect error:", err?.message || err);
    process.exit(1);
  });
