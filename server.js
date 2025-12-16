const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const path = require("path");
const boardRoutes = require("./routes/board");

const app = express();
const PORT = process.env.PORT || 3000;

// 미들웨어 설정
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// 라우트 설정
app.use("/api/board", boardRoutes);

// 프로덕션 환경에서 React 빌드 파일 제공
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "client/build")));

  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "client/build", "index.html"));
  });
}

// 기본 라우트
app.get("/", (req, res) => {
  res.json({
    message: "게시판 API 서버입니다.",
    endpoints: {
      "GET /api/board": "모든 게시글 조회",
      "GET /api/board/:id": "특정 게시글 조회",
      "POST /api/board": "게시글 작성",
      "PUT /api/board/:id": "게시글 수정",
      "DELETE /api/board/:id": "게시글 삭제",
    },
  });
});

// 서버 시작
app.listen(PORT, () => {
  console.log(`서버가 포트 ${PORT}에서 실행 중입니다.`);
});
