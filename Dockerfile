# Node.js 18 LTS 이미지 사용
FROM node:18-alpine

# 작업 디렉토리 설정
WORKDIR /app

# 서버 의존성 설치
COPY package*.json ./
RUN npm install --production

# 클라이언트 의존성 설치 및 빌드
COPY client/package*.json ./client/
RUN cd client && npm install && npm run build

# 서버 코드 복사
COPY . .

# 포트 노출
EXPOSE 3000

# 환경 변수 설정
ENV NODE_ENV=production

# 애플리케이션 실행
CMD ["npm", "start"]

