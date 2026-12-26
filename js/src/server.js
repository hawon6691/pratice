import "dotenv/config";
import express from "express";
import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

const app = express();
app.use(express.json());

const swaggerSpec = swaggerJSDoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "연습용 Express API",
      version: "1.0.0",
    },
    servers: [
      {
        url: "/",
      },
    ],
  },
  apis: ["./src/server.js"],
});

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

/**
 * @openapi
 * /health:
 *   get:
 *     summary: 서버 상태 확인
 *     responses:
 *       200:
 *         description: 정상 동작 중
 */
app.get("/health", (req, res) => {
  const data = {
    ok: true,
    message: "서버가 정상 작동 중입니다.",
  };
  console.log(`${data.ok}`);
  res.json(data);
});

/**
 * @openapi
 * /echo:
 *   post:
 *     summary: 보낸 데이터를 그대로 응답
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: 민수
 *     responses:
 *       201:
 *         description: 응답 성공
 */
app.post("/echo", (req, res) => {
//   const { name: rawName, age } = req.body ?? {};
  const name = (typeof req.body?.name === "string" ? req.body.name.trim() : "") || "손님";
  const data = {
    greeting: `안녕하세요, ${name}님!`,
    received: req.body,
  };

  console.log(`${data.greeting}`);
  res.status(201).json(data);
});

const port = Number(process.env.PORT) || 3000;

app.listen(port, () => {
  console.log(`http://localhost:${port} 에서 서버 실행 중`);
  console.log(`Swagger 문서: http://localhost:${port}/api-docs`);
});
