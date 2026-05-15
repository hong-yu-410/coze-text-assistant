# Coze 文本分析智能助手｜NPM/Vite 手机端 H5 部署版

这个版本不再使用 CDN：

```html
https://lf-cdn.coze.cn/obj/unpkg/latest/coze/web-sdk/dist/umd/index.min.js
```

而是通过 NPM 包 `@coze/web-sdk` 接入，更适合正式部署到 Vercel、Netlify、公司服务器等公网环境。

---

## 1. 本地运行

先安装 Node.js。

然后在项目文件夹中运行：

```bash
npm install
```

复制环境变量文件：

```bash
copy .env.example .env
```

Mac/Linux 用：

```bash
cp .env.example .env
```

打开 `.env`，填写：

```env
VITE_COZE_PROJECT_ID=7621575179168284718
VITE_COZE_TOKEN=你的完整Token
```

然后运行：

```bash
npm run dev
```

浏览器打开终端提示的网址，例如：

```text
http://localhost:5173
```

---

## 2. 打包

```bash
npm run build
```

生成的正式文件在：

```text
dist
```

把 `dist` 文件夹上传到公司服务器、阿里云、腾讯云静态网站即可。

---

## 3. 部署到 Vercel

1. 把整个项目上传到 GitHub。
2. 打开 Vercel，新建项目，导入这个 GitHub 仓库。
3. 在 Environment Variables 里添加：

```text
VITE_COZE_PROJECT_ID = 7621575179168284718
VITE_COZE_TOKEN = 你的完整Token
```

4. 点击 Deploy。
5. 获得公网链接，例如：

```text
https://xxx.vercel.app
```

6. 用这个链接生成二维码。

---

## 4. 部署到 Netlify

1. 把整个项目上传到 GitHub。
2. Netlify 新建项目，导入仓库。
3. Build command 填：

```bash
npm run build
```

4. Publish directory 填：

```text
dist
```

5. Environment variables 添加：

```text
VITE_COZE_PROJECT_ID = 7621575179168284718
VITE_COZE_TOKEN = 你的完整Token
```

6. 部署完成后获得公网链接。
7. 用公网链接生成二维码。

---

## 5. 重要安全提醒

当前方案会把 token 打包进前端代码中，适合内部测试或低风险场景。

如果要正式对外长期使用，建议让技术人员做一个后端 token 中转，不要把长期 token 直接暴露在前端。
