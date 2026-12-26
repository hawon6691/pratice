# 🚀 Backend Project Template

백엔드 프로젝트(NestJS, Express, Spring Boot, Django)를 빠르게 시작하기 위한 공통 템플릿 레포지토리입니다.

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

## 📦 프레임워크별 초기 필수 패키지 요약 (Node.js 계열)

2026년 기준 **Node.js 22 LTS 이상** 및 **ESM(`"type": "module"`)** 환경을 권장합니다.

### 1. Express.js 5.x (JavaScript)
* **필수:** `express`, `cors`, `helmet`, `dotenv` (또는 Node 내장 `--env-file=.env`)
* **개발 도구:** `@biomejs/biome` (린트·포매팅 통합) 또는 `eslint` + `prettier`, Node 내장 `--watch`
* **상황별 추천:** `zod`(검증), `prisma` / `drizzle-orm` / `pg`(DB), `argon2`(해싱), `jsonwebtoken`, `pino` + `pino-pretty`(로깅), `express-rate-limit`
* ⚠️ **주의:** Express 5에서는 비동기 에러가 자동 전달되므로 `express-async-errors`를 설치하지 마세요.

**최소 필수 설치**
```bash
npm install express cors helmet dotenv
npm install -D @biomejs/biome
```

**한꺼번에 설치 (실전 API 권장 풀세트)**
```bash
npm install express cors helmet dotenv zod argon2 jsonwebtoken cookie-parser express-rate-limit pino pino-pretty swagger-ui-express swagger-jsdoc
npm install -D @biomejs/biome vitest supertest
```

### 2. NestJS 12.x (TypeScript 6)
* **필수 코어:** `nest new` 기본 스캐폴딩 (ESM, Vitest 4, `oxlint`, `typescript@^6`)
* **추가 권장:** `zod`(Standard Schema 네이티브 지원), `@nestjs/config`, `@nestjs/swagger`, `helmet`
* **상황별 추천:** `prisma` / `@nestjs/drizzle` / `@nestjs/typeorm`(DB), `@nestjs/throttler`, `nestjs-pino`, `@nestjs/authentication`(또는 `@nestjs/jwt` + `@nestjs/passport`), `argon2`
* ⚠️ **주의:** `@nestjs/schematics` 12와의 충돌 방지를 위해 **`typescript@^6`**을 유지하세요.

**최소 필수 추가 설치**
```bash
npm install zod @nestjs/config @nestjs/swagger helmet
```

**한꺼번에 설치 (`nest new` 이후 실전 API 권장 풀세트)**
```bash
npm install zod @nestjs/config @nestjs/swagger helmet @nestjs/throttler @nestjs/jwt @nestjs/passport passport passport-jwt argon2 nestjs-pino pino-http pino-pretty
npm install -D @types/passport-jwt
```

---

## 📚 프레임워크별 Swagger (OpenAPI 3.0) 초기 설정

새 프로젝트 생성 후 아래 가이드를 참고하여 API 문서화를 바로 연동할 수 있습니다.

### 1. NestJS (TypeScript)
**설치**
```bash
npm install --save @nestjs/swagger
```

**`main.ts` 설정**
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
