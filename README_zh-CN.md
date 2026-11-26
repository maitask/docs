# Maitask 文档站

本仓库为 Maitask 官方文档站，基于 Nextra 构建。

## 本地开发

```bash
npm install
npm run dev
```

## 生产构建

```bash
npm run build
npm run start
```

## 目录说明

- `app/`：文档页面与导航元数据
- `app/layout.tsx`：Nextra 站点布局
- `theme.config.tsx`：主题与站点配置
- `public/`：favicon 与透明品牌标志

## 说明

- 文档仅记录已实现并通过验证的当前契约与运维方式（见 `CLAUDE.md`）。
