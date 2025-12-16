# 게시판 애플리케이션

Express 백엔드와 React 프론트엔드를 포함한 게시판 애플리케이션입니다.

## 기능

- 게시글 조회 (전체/상세)
- 게시글 작성
- 게시글 수정
- 게시글 삭제
- 반응형 웹 UI

## API 엔드포인트

- `GET /api/board` - 모든 게시글 조회
- `GET /api/board/:id` - 특정 게시글 조회
- `POST /api/board` - 게시글 작성
  ```json
  {
    "title": "제목",
    "content": "내용",
    "author": "작성자 (선택)"
  }
  ```
- `PUT /api/board/:id` - 게시글 수정
- `DELETE /api/board/:id` - 게시글 삭제

## 로컬 실행

### 백엔드 서버 실행

```bash
# 루트 디렉토리에서
npm install
npm start
```

개발 모드 (nodemon):

```bash
npm run dev
```

### 프론트엔드 개발 서버 실행

```bash
# client 디렉토리에서
cd client
npm install
npm start
```

프론트엔드는 `http://localhost:3000`에서 실행됩니다.
백엔드 API는 `http://localhost:3000/api`에서 사용할 수 있습니다.

### 프로덕션 빌드

프론트엔드를 빌드하여 서버에서 제공:

```bash
cd client
npm run build
```

빌드된 파일은 `client/build` 디렉토리에 생성되며, 프로덕션 모드에서 서버가 자동으로 제공합니다.

## Docker를 사용한 배포

### Docker 이미지 빌드 및 실행

```bash
# 이미지 빌드
docker build -t board-server .

# 컨테이너 실행
docker run -d -p 3000:3000 --name board-server board-server
```

### Docker Compose 사용

```bash
# 빌드 및 실행
docker-compose up -d

# 로그 확인
docker-compose logs -f

# 중지
docker-compose down
```

## 테스트 예시

### 게시글 작성

```bash
curl -X POST http://localhost:3000/api/board \
  -H "Content-Type: application/json" \
  -d '{"title":"첫 번째 게시글","content":"게시글 내용입니다.","author":"홍길동"}'
```

### 모든 게시글 조회

```bash
curl http://localhost:3000/api/board
```

### 특정 게시글 조회

```bash
curl http://localhost:3000/api/board/1
```

### 게시글 수정

```bash
curl -X PUT http://localhost:3000/api/board/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"수정된 제목","content":"수정된 내용"}'
```

### 게시글 삭제

```bash
curl -X DELETE http://localhost:3000/api/board/1
```

## 프로젝트 구조

```
.
├── server.js              # Express 서버 메인 파일
├── routes/
│   └── board.js          # 게시판 API 라우트
├── client/               # React 프론트엔드
│   ├── src/
│   │   ├── App.js       # 메인 컴포넌트
│   │   ├── components/  # React 컴포넌트
│   │   └── services/    # API 서비스
│   └── public/
├── Dockerfile           # Docker 이미지 빌드 설정
└── docker-compose.yml   # Docker Compose 설정
```

## 주의사항

현재는 메모리 기반 저장소를 사용하므로 서버를 재시작하면 데이터가 초기화됩니다. 프로덕션 환경에서는 데이터베이스(MySQL, PostgreSQL, MongoDB 등)를 사용하는 것을 권장합니다.
