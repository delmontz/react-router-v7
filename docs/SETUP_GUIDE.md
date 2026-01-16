# 環境構築手順書

React Router v7 + axios + MSW プロジェクトを一から構築する手順です。

## 前提条件

- Node.js 18 以上
- npm または yarn

---

## 1. プロジェクト作成

```bash
# プロジェクトディレクトリを作成
mkdir react-router-v7-msw-demo
cd react-router-v7-msw-demo

# package.json を初期化
npm init -y
```

## 2. 依存関係のインストール

```bash
# 本番依存
npm install react react-dom react-router axios

# 開発依存
npm install -D typescript vite @vitejs/plugin-react
npm install -D @types/react @types/react-dom
npm install -D tailwindcss @tailwindcss/vite
npm install -D msw
```

## 3. 設定ファイルの作成

### tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  },
  "include": ["src"]
}
```

### vite.config.ts

```typescript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
```

### index.html

```html
<!DOCTYPE html>
<html lang="ja">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>React Router v7 + MSW Demo</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### package.json scripts

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview"
  }
}
```

## 4. ディレクトリ構造の作成

```bash
mkdir -p src/api/types
mkdir -p src/api/endpoints
mkdir -p src/mocks/data
mkdir -p src/mocks/handlers
mkdir -p src/pages
mkdir -p public
```

## 5. API 型定義の作成

### src/api/types/user.ts

```typescript
export type User = {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
};

export type UserRole = "admin" | "user" | "guest";

export type CreateUserRequest = {
  email: string;
  name: string;
  password: string;
  role?: UserRole;
};

export type CreateUserResponse = {
  user: User;
};

export type GetUserResponse = {
  user: User;
};

export type GetUsersResponse = {
  users: User[];
  total: number;
};
```

### src/api/types/index.ts

```typescript
export * from "./user";
// 他の型も同様にエクスポート
```

## 6. axios クライアントの作成

### src/api/client.ts

```typescript
import axios from "axios";

const apiClient = axios.create({
  baseURL: "/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

export default apiClient;
```

## 7. API エンドポイント関数の作成

### src/api/endpoints/user.ts

```typescript
import apiClient from "../client";
import type {
  GetUsersResponse,
  CreateUserRequest,
  CreateUserResponse,
} from "../types";

export const getUsers = async (): Promise<GetUsersResponse> => {
  const response = await apiClient.get<GetUsersResponse>("/users");
  return response.data;
};

export const createUser = async (
  data: CreateUserRequest
): Promise<CreateUserResponse> => {
  const response = await apiClient.post<CreateUserResponse>("/users", data);
  return response.data;
};
```

### src/api/endpoints/index.ts

```typescript
export * from "./user";
```

## 8. MSW のセットアップ

### Service Worker の生成

```bash
npx msw init public/ --save
```

### src/mocks/data/user.ts

```typescript
import type { User } from "@/api/types";

export const mockUsers: User[] = [
  {
    id: "1",
    email: "admin@example.com",
    name: "管理者",
    role: "admin",
    createdAt: "2024-01-01T00:00:00.000Z",
    updatedAt: "2024-01-01T00:00:00.000Z",
  },
];

export const getUsersData = () => mockUsers;
```

### src/mocks/handlers/user.ts

```typescript
import { http, HttpResponse, delay } from "msw";
import type { GetUsersResponse } from "@/api/types";
import { getUsersData } from "../data";

export const userHandlers = [
  http.get("/api/users", async () => {
    await delay(300);
    const users = getUsersData();
    const response: GetUsersResponse = { users, total: users.length };
    return HttpResponse.json(response);
  }),
];
```

### src/mocks/handlers/index.ts

```typescript
import { userHandlers } from "./user";

export const handlers = [...userHandlers];
```

### src/mocks/browser.ts

```typescript
import { setupWorker } from "msw/browser";
import { handlers } from "./handlers";

export const worker = setupWorker(...handlers);
```

## 9. React アプリケーションの作成

### src/main.tsx

```typescript
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

async function enableMocking() {
  if (import.meta.env.DEV) {
    const { worker } = await import("./mocks/browser");
    return worker.start({ onUnhandledRequest: "bypass" });
  }
}

enableMocking().then(() => {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
});
```

### src/App.tsx

```typescript
import { BrowserRouter, Routes, Route } from "react-router";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<div>Hello World</div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
```

### src/index.css

```css
@import "tailwindcss";
```

### src/vite-env.d.ts

```typescript
/// <reference types="vite/client" />
```

## 10. 起動確認

```bash
npm run dev
```

http://localhost:5173 にアクセスして動作確認。

---

## ポイント

### 型の共有

`src/api/types/` に定義した型を、axios エンドポイントと MSW ハンドラーの両方でインポートすることで、型の整合性を保証します。

### MSW ハンドラーの分割

エンドポイントごとにファイルを分け、`handlers/index.ts` で統合することで保守性を高めます。

### 開発環境のみ MSW 有効化

`import.meta.env.DEV` で判定し、本番ビルドには MSW を含めません。
