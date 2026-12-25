# 孙翰阳 · 3D 简历

滚动驱动的 3D 个人简历网页：固定 3D 人物背景（滚动运镜 + 眼球跟随鼠标/手指）+ 可滚动的履历与作品内容。PC 与移动端均可访问。

在线访问：https://sun-824.github.io/3d-resume/

## 说明

- 代码基于开源项目 [dayinji/sen-3d-resume](https://github.com/dayinji/sen-3d-resume)（MIT 协议，见 LICENSE / NOTICE），人物模型与简历文案已替换为本站作者自己的内容；当前履历文案为占位内容，后续会更新为准确信息。
- 眼球为分层结构：眼白（scleraL/R）固定不动，只有虹膜层（irisL/R）平移跟随指针。

## 本地运行

```bash
# 还原二进制资产
base64 -d public/models/hanyang.glb.b64 > public/models/hanyang.glb

npm install
npm run dev    # http://localhost:5173
npm run build  # 构建到 dist/
```

## 改内容

- About 文案：`src/App.tsx` 的 `COPY`
- 履历条目：`src/ui/Resume.tsx`
- 作品列表：`src/data/works.ts`，详情：`src/content/works/<slug>.md`
