import express from "express";
import connectDatabase from "./database/db.js";
import route from "./routes/user.route.js";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes.js";
import swaggerRoute from "./routes/swagger.router.js";
import swaggerUi from "swagger-ui-express";

import newsRoute from "./routes/news.route.js"
import cors from "cors";

dotenv.config();

const app = express();
const PORT = process.env.PORT;

connectDatabase();

app.use(cors({
  origin: [
    "http://localhost:5002",
      "https://breaknws-tvq1.onrender.com",
    "https://breaknews-tvq1.onrender.com"],
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.use(express.json());
app.use("/user", 
swaggerUi.setup(null, {
    swaggerOptions: {
        requestInterceptor: function(request){
            request.headers.Origin = `https://breaknews-tvq1.onrender.com`;
            return request;
        },
        url: `https://breaknews-tvq1.onrender.com/user`,
    }
}),  
  route);
app.use("/auth", authRoutes);
app.use("/news", newsRoute);
app.use("/doc", swaggerRoute);

dotenv.config();

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});