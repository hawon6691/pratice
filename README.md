# 🚀 Backend Project Template

백엔드 프로젝트(**NestJS, Express, Spring Boot, Django**)를 빠르게 시작하기 위한 공통 템플릿 레포지토리입니다.

---

## 📌 Git 컨벤션

이슈 생성부터 브랜치, 커밋 메시지까지 라벨을 기준으로 통일하여 관리합니다.

### 1. 라벨 및 템플릿 목록
| 라벨 | 이슈 말머리 | 설명 |
| :--- | :--- | :--- |
| `feature` | `[FEAT]` | 새로운 기능 추가 및 구현 |
| `bug` | `[BUG]` | 의도하지 않은 동작이나 오류 수정 (일반 버그) |
| `hotfix` | `[HOTFIX]` | 운영 환경에서 발생한 치명적 버그의 긴급 수정 |
| `refactor` | `[REFACT]` | 결과의 변경 없이 코드의 구조나 가독성, 성능 개선 |
| `perf` | `[PERF]` | 쿼리 튜닝, 인덱스 추가, 캐싱 도입 등 응답 속도 및 처리량 개선 |
| `db` | `[DB]` | 테이블 설계, 스키마 변경, 마이그레이션 스크립트 작성 |
| `infra` | `[INFRA]` | Docker, GitHub Actions, 클라우드 및 웹 서버 설정 등 배포·인프라 구성 |
| `test` | `[TEST]` | 테스트 코드 작성 및 수정 |
| `docs` | `[DOCS]` | README, 주석, API 문서 수정 등 코드 변경 없는 문서 작업 |
| `chore` | `[CHORE]` | 빌드 설정, 패키지 매니저 수정 등 프로덕션 코드 변경 없는 기타 작업 |

### 2. 브랜치 & 커밋 규칙
* **브랜치명:** `라벨/#이슈번호/구현할내용` (예: `feature/#12/social-login`)
* **커밋 메시지:** `라벨: (#이슈번호) 구현한 내용` (예: `feature: (#12) 카카오 로그인 API 구현`)
* **PR 작성:** 본문에 `Closes #이슈번호`를 기입하여 머지 시 이슈가 자동으로 닫히도록 합니다.

---

## 📦 프레임워크별 패키지 가이드 (Node.js 계열 · 2026년 기준)

> 💡 **공통 권장 환경:** **Node.js 22 LTS 이상(또는 24 LTS)** 및 **ESM(`"type": "module"`)**  
> Node.js 18·20은 보안 지원이 종료되었으므로 신규 프로젝트는 22 LTS 이상으로 시작하세요.

---

### 🟢 1. Express.js 5.x (JavaScript)

Express 5는 비동기(`async`) 라우트 에러가 전역 에러 핸들러로 자동 전달됩니다.  
⚠️ **주의:** 구버전용 `express-async-errors`는 로드 시 충돌하므로 **설치하지 마세요.**

#### ① 필수 패키지 (기본 구성)
| 패키지 | 역할 | 비고 |
| :--- | :--- | :--- |
| `express` | HTTP 라우팅, 미들웨어, JSON 파싱 | 5.3.0 권장 (`body-parser` 내장) |
| `cors` | 교차 출처 리소스 공유 허용 | 운영 환경은 `origin` 명시 |
| `helmet` | HTTP 보안 응답 헤더 자동 설정 | XSS, 클릭재킹 등 완화 |
| `dotenv` | `.env` 환경 변수 로드 | Node 22+는 `--env-file=.env`로 대체 가능 |
| `@biomejs/biome` | 린트·포매팅 통합 개발 도구 | `eslint` + `prettier` 대체 가능 (자동 재시작은 Node 내장 `--watch`) |

#### ② 상황에 따라 좋은 패키지 (요구사항별 선택)
* ✅ **요청 데이터 검증:** `zod` (가장 권장), `joi`, `express-validator`
* 🗄️ **DB / ORM:** `prisma` + `@prisma/client`, `drizzle-orm` + `drizzle-kit`, `pg` / `postgres` / `mysql2`, `sequelize`, `mongoose`, `kysely`, `knex`
* 🔐 **인증 · 보안:** `argon2`(비밀번호 해싱 1순위), `bcrypt` / `bcryptjs`, `jsonwebtoken`, `cookie-parser`, `express-rate-limit`, `passport`
* 📁 **파일 · 응답 최적화:** `multer` (**2.5.0+** 보안 패치 필수), `compression` (**1.8.2+**)
* 📝 **로깅:** `morgan` (개발용, **1.12.1+**), `pino` + `pino-pretty` (운영 추천), `winston`
* 📄 **API 문서 · 테스트:** `swagger-ui-express`, `swagger-jsdoc`, `vitest`, `supertest`
* ⚡ **캐시 · 큐 · 실시간:** `ioredis`(또는 `redis`), `bullmq`, `socket.io`, `nodemailer`

#### ③ 알아두면 좋은 패키지 (생산성 · 확장 · 최신 생태계)
* ⚡ `@biomejs/biome`: 단일 설정 파일(`biome.json`)로 초고속 검사·포매팅·CI 검증
* 🌍 `cross-env` / `env-cmd` / `dotenv-cli`: OS 구분 없는 환경 변수 스크립트 실행
* 🔍 `@opentelemetry/instrumentation-express`: OpenTelemetry 기반 분산 트레이싱
* 🤖 `@modelcontextprotocol/express`: AI 에이전트용 MCP 서버 어댑터
* 🧭 대체 프레임워크: `Fastify 5`(고성능·스키마 검증), `Hono 5`(엣지·멀티 런타임), `Koa 3`(초경량 미들웨어)

#### 💻 한꺼번에 설치하기 (Express.js)
```bash
# 1) 최소 필수 설치
npm install express cors helmet dotenv
npm install -D @biomejs/biome

# 2) 실전 API 권장 풀세트 (DB · ORM · 인프라는 아래 ③번에서 추가 선택)
npm install express cors helmet dotenv zod argon2 jsonwebtoken cookie-parser express-rate-limit pino pino-pretty swagger-ui-express swagger-jsdoc
npm install -D @biomejs/biome vitest supertest
```

#### 🗄️ 한꺼번에 추가하기: DB · ORM · Supabase · 인프라별 (Express.js)
```bash
# [Case A] PostgreSQL + Prisma ORM (로컬 Docker · AWS RDS · K8s PostgreSQL 공통)
npm install pg @prisma/client @prisma/adapter-pg
npm install -D prisma

# [Case B] PostgreSQL + Drizzle ORM (가볍고 SQL 친화적)
npm install pg drizzle-orm
npm install -D drizzle-kit

# [Case C] 순수 SQL 중심 (드라이버 또는 쿼리 빌더)
npm install pg                # 또는 ESM 친화: npm install postgres
# 쿼리 빌더까지 필요 시: npm install kysely  (또는 npm install knex)

# [Case D] MySQL / MariaDB (순수 SQL 또는 ORM 선택)
npm install mysql2            # MariaDB도 mysql2 호환 (전용 드라이버 필요 시: mariadb)
# Prisma 함께 사용 시: npm install mysql2 @prisma/client && npm install -D prisma
# Drizzle 함께 사용 시: npm install mysql2 drizzle-orm && npm install -D drizzle-kit
# Sequelize 함께 사용 시: npm install mysql2 sequelize

# [Case E] MongoDB (ODM: Mongoose)
npm install mongoose

# [Case F] Supabase (선택 사항 · SDK 연동 방식)
npm install @supabase/supabase-js
npm install -D supabase

# [Case G] AWS 환경 (RDS + S3 파일 업로드 + Secrets Manager/SSM)
npm install pg @aws-sdk/client-s3 @aws-sdk/s3-request-presigner @aws-sdk/client-secrets-manager
# (RDS가 MySQL/MariaDB인 경우 pg 대신 mysql2 설치)

# [Case H] Redis (로컬 Docker · AWS ElastiCache · K8s Redis 캐시/큐/Rate Limit)
npm install ioredis bullmq

# [Case I] Kubernetes (K8s) 헬스 체크 및 종료 시그널(Graceful Shutdown)
npm install @godaddy/terminus   # 또는 express 라우트로 /healthz · /readyz 직접 구현
```

---

### 🦁 2. NestJS 12.x (TypeScript 6)

NestJS 12는 코어 패키지가 **ESM 전용**으로 전환되었으며, `nest new` 기본 스캐폴딩은 **ESM · TypeScript 6 · Vitest 4 · `oxlint`** 환경을 구성합니다.  
⚠️ **주의:** `@nestjs/schematics` 12와의 충돌 방지를 위해 **`typescript@^6`**을 유지하세요 (`typescript@latest`는 TS 7).

#### ① 필수 패키지 (코어 및 기본 추가)
| 패키지 | 역할 | 비고 |
| :--- | :--- | :--- |
| `@nestjs/core`, `@nestjs/common` | 모듈, DI 컨테이너, 데코레이터 | ESM 전용, `errorCode` 지원 |
| `@nestjs/platform-express` | 하부 HTTP 어댑터 | 대안: `platform-fastify`, `NodeAdapter` |
| `reflect-metadata`, `rxjs` | 메타데이터 · 비동기 스트림 | `rxjs@^7.1.0` 필수 |
| `zod` | 요청 DTO/파라미터 검증 | v12 Standard Schema 네이티브 지원 (대안: `class-validator` + `class-transformer`) |
| `@nestjs/cli`, `@nestjs/schematics` | 생성 · 빌드 · 업그레이드 CLI | 전역·로컬 버전 동기화 권장 |
| `typescript@^6`, `@types/node` | 컴파일러 및 타입 정의 | Express 어댑터 사용 시 `@types/express` 포함 |

#### ② 상황에 따라 좋은 패키지 (공식 1st-party 중심)
* ⚙️ **설정 · 문서 · 보안:** `@nestjs/config`, `@nestjs/swagger`, `helmet`, `@nestjs/throttler`
* 🗄️ **DB / ORM:** `prisma` + `@prisma/client`, `@nestjs/drizzle`, `@nestjs/typeorm`, `@nestjs/mongoose`, `@nestjs/sequelize`, `kysely`
* 🔐 **인증 · 인가:** `@nestjs/authentication` & `@nestjs/authorization` (공식 1st-party) 또는 `@nestjs/jwt` + `@nestjs/passport`, `argon2`
* ⏱️ **비동기 · 캐시 · 유틸:** `@nestjs/cache-manager`, `@nestjs/bullmq`, `@nestjs/schedule`, `@nestjs/mail`, `@nestjs/storage`, `@nestjs/i18n`, `@nestjs/terminus`(헬스 체크)
* 📝 **로깅 · 테스트:** `nestjs-pino` (추천), `nest-winston`, `@nestjs/testing` + `vitest` (신규 기본) / `supertest`

#### ③ 알아두면 좋은 패키지 (엔터프라이즈 · 분산 · AI)
* 📊 `@nestjs/observe`: 네이티브 관측성 플랫폼(자동 계측 + AI 디버깅용 읽기 전용 MCP)
* 🛡️ `@nestjs/resilience`: 외부 API 재시도, 타임아웃, 서킷 브레이커
* 🔁 `@nestjs/idempotency`, `@nestjs/outbox`, `@nestjs/locks`: 중복 요청 방지, 트랜잭셔널 아웃박스, 분산 락
* 🔗 `@nestjs/webhooks`, `@nestjs/workflows`: 신뢰성 있는 웹훅 및 장기 워크플로우
* 🤖 `@nestjs/ai`, `@nestjs/mcp`: LLM·에이전트 통합 및 MCP 서버 구축
* ⚡ `oxlint` (+ `oxlint-tsgolint`), `@biomejs/biome`, `Rspack`, `nestjs-zod`, `@nestjs/cqrs`

#### 💻 한꺼번에 설치하기 (NestJS)
```bash
# 1) 프로젝트 생성
npm install -g @nestjs/cli
nest new my-nest-app
cd my-nest-app

# 2) 최소 필수 추가 설치
npm install zod @nestjs/config @nestjs/swagger helmet

# 3) 실전 API 권장 풀세트 (DB · ORM · 인프라는 아래에서 추가 선택)
npm install zod @nestjs/config @nestjs/swagger helmet @nestjs/throttler @nestjs/jwt @nestjs/passport passport passport-jwt argon2 nestjs-pino pino-http pino-pretty
npm install -D @types/passport-jwt
```

#### 🗄️ 한꺼번에 추가하기: DB · ORM · Supabase · 인프라별 (NestJS)
```bash
# [Case A] PostgreSQL + Prisma ORM (로컬 Docker · AWS RDS · K8s PostgreSQL 공통)
npm install pg @prisma/client @prisma/adapter-pg
npm install -D prisma @types/pg

# [Case B] PostgreSQL + Drizzle ORM (공식 모듈)
npm install pg @nestjs/drizzle drizzle-orm
npm install -D drizzle-kit @types/pg

# [Case C] PostgreSQL + TypeORM (공식 모듈)
npm install pg @nestjs/typeorm typeorm
npm install -D @types/pg

# [Case D] MySQL / MariaDB (공식 TypeORM / Drizzle / Sequelize / Prisma)
npm install mysql2 @nestjs/typeorm typeorm       # 가장 많이 쓰이는 공식 조합 (MariaDB 호환)
# Prisma 함께 사용 시: npm install mysql2 @prisma/client && npm install -D prisma
# Drizzle 함께 사용 시: npm install mysql2 @nestjs/drizzle drizzle-orm && npm install -D drizzle-kit
# Sequelize 함께 사용 시: npm install mysql2 @nestjs/sequelize sequelize

# [Case E] MongoDB (공식 Mongoose 모듈)
npm install @nestjs/mongoose mongoose

# [Case F] Supabase (선택 사항 · SDK 연동 방식 — SupabaseModule/Service로 래핑)
npm install @supabase/supabase-js
npm install -D supabase

# [Case G] AWS 환경 (RDS + S3 스토리지 + Secrets Manager)
npm install pg @aws-sdk/client-s3 @aws-sdk/s3-request-presigner @aws-sdk/client-secrets-manager
npm install -D @types/pg
# (RDS가 MySQL/MariaDB인 경우 pg/@types/pg 대신 mysql2 설치)

# [Case H] Redis (로컬 Docker · AWS ElastiCache · K8s Redis 캐시/작업 큐)
npm install ioredis @nestjs/cache-manager cache-manager @nestjs/bullmq bullmq

# [Case I] Kubernetes (K8s) Liveness/Readiness 헬스 체크 & 관측성
npm install @nestjs/terminus
# (선택) 네이티브 관측성: npm install @nestjs/observe
```

---

### 🏗️ 3. 인프라 · 환경별 핵심 체크포인트 (PostgreSQL · MySQL/MariaDB · MongoDB · Supabase · AWS · Docker · K8s)

> 🧩 DB와 인프라는 **프레임워크와 무관하게** 아래 원칙만 지키면 환경이 바뀌어도 `.env` 값 교체만으로 대응할 수 있습니다.

| 환경 | 연결 방식 & 추천 패키지 | ⚠️ 실무 주의사항 |
| :--- | :--- | :--- |
| 🐘 **PostgreSQL** | `pg` + `prisma` / `drizzle-orm` / `typeorm` / `kysely` | 파라미터 바인딩(`$1`, `$2`) 필수, 전역 Connection Pool 재사용, 운영 환경 `synchronize: true` 금지 |
| 🐬 **MySQL / MariaDB** | `mysql2` + `prisma` / `drizzle-orm` / `typeorm` / `sequelize` | 파라미터 바인딩(`?`) 필수, 문자셋 `utf8mb4` 통일, MariaDB도 대부분 `mysql2`로 호환 |
| 🍃 **MongoDB** | `mongoose` / `@nestjs/mongoose` | 비정형·문서형 데이터에 강점 · 스키마 검증과 인덱스 설계 필수 (Prisma 사용 시 버전별 MongoDB 지원 범위 확인) |
| ⚡ **Supabase (선택 사항)** | `@supabase/supabase-js` (+ `supabase` CLI) 또는 `DATABASE_URL`로 직접 연결 | `SERVICE_ROLE_KEY`는 RLS를 우회하므로 **백엔드 `.env`에만 보관** · 풀러(Transaction/Session)와 마이그레이션 연결 구분 |
| ☁️ **AWS (RDS · S3 · Secrets)** | `pg`(또는 `mysql2`) + `@aws-sdk/client-s3` + `@aws-sdk/client-secrets-manager` | EC2/ECS/EKS에서는 액세스 키 대신 **IAM Role** 사용 권장 · S3 업로드는 Presigned URL 활용 |
| 🐳 **내부 Docker / Compose** | `pg`/`mysql2`/`mongoose` + `ioredis` + `docker-compose.yml` | 컨테이너 간 통신 호스트명은 `localhost`가 아니라 **서비스명**(예: `postgres`, `mysql`, `mongo`, `redis`) 사용 · `.env.example`로 팀 키 통일 |
| ☸️ **Kubernetes (K8s)** | `@nestjs/terminus` (또는 `/healthz`, `/readyz` 라우트) + `pino` | Liveness/Readiness 프로브 분리 · `SIGTERM` 수신 시 DB/Redis 풀 안전 종료(Graceful Shutdown) · `pino` JSON 로그를 표준 출력(stdout)으로 전송 |

#### 💻 Supabase 선택 설치 명령어 (공통)
```bash
# SDK 설치
npm install @supabase/supabase-js

# (선택) 로컬 개발 · 마이그레이션 · TypeScript 타입 생성 CLI
npm install -D supabase
```

---

## 📚 프레임워크별 Swagger (OpenAPI 3.0) 초기 설정

새 프로젝트 생성 후 아래 가이드를 참고하여 API 문서화를 바로 연동할 수 있습니다.

### 1. NestJS (TypeScript)
**설치**
```bash
npm install --save @nestjs/swagger
```

**`src/main.ts` 설정**
```typescript
import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('API 명세서')
    .setDescription('API 설명')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document); // 접속: /api-docs

  await app.listen(3000);
}
bootstrap();
```

---

### 2. Express.js (JavaScript, ESM 기준)
**설치**
```bash
npm install swagger-ui-express swagger-jsdoc
```

**`src/app.js` 설정**
```javascript
import express from 'express';
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';

const app = express();

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API 명세서',
      version: '1.0.0',
    },
  },
  apis: ['./src/routes/*.js'],
};

const specs = swaggerJsdoc(options);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs)); // 접속: /api-docs

export default app;
```

---

### 3. Spring Boot (Java)
Spring Boot 3.x 이상 기준이며, 의존성 추가 후 별도 설정 없이 `/swagger-ui/index.html`로 접속 가능합니다.

**`build.gradle` 의존성 추가**
```groovy
dependencies {
    implementation 'org.springdoc:springdoc-openapi-starter-webmvc-ui:2.8.5'
}
```

---

### 4. Django (Python)
DRF(Django REST Framework) 환경 기준입니다.

**설치**
```bash
pip install drf-spectacular
```

**`settings.py` 설정**
```python
INSTALLED_APPS = [
    # ...
    'rest_framework',
    'drf_spectacular',
]

REST_FRAMEWORK = {
    'DEFAULT_SCHEMA_CLASS': 'drf_spectacular.openapi.AutoSchema',
}
```

**`urls.py` 라우팅 추가**
```python
from django.urls import path
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView

urlpatterns = [
    path('api/schema/', SpectacularAPIView.as_view(), name='schema'),
    path('api/docs/', SpectacularSwaggerView.as_view(url_name='schema'), name='swagger-ui'),
]
```
