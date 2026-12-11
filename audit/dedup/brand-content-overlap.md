# 06｜品牌数据库一致性与文案重复审计

扫描日期：2026-12-11  
命中 12 家机场品牌数据的项目数：**23 / 27 个**。

## 1. 合理共享 vs 有害重复边界

- **F 类（合理共享）**：12 家品牌的客观实体参数（中英文名、官方 Logo、线路架构、明确标价、支持协议、云界线异常链接标记、榴莲云 HTTP 协议提示）应当统一维护于单一事实源 `04_PROVIDER_DATA.json`，避免不同站点出现价格过期或参数打架。
- **B/D 类（需防重复）**：品牌简介、适用人群分析、评测结论、FAQ 与对比角度**不得跨站共用同一段文案**。

## 2. 发现的跨站品牌资料冲突（H 类待核验）

1. **主推位继承冲突**：旧矩阵站点（如 `fanqiangjichang.cc`、`jichangssr`、`2027jichangtuijian.blog`）普遍采用「前三主推（边缘节点/极连云/光年梯）」；而 `jichangvalue.blog` 严格执行「仅边缘节点唯一主推」。
2. **优惠码展示冲突**：`jichangjiasu.homes`、`Nicejichang.click`、`fanqiangjichang.cc` 等站点直接展示未实时核验的优惠码（如 `xk808`、`JLY888`、`GNT80`）；`jichangvalue.blog` 按严谨规范暂不展示未经官网实时核验的优惠码。
3. **云界线异常 URL 冲突**：原始链接 `https\:/youxia01.yunjiexianaff.com/#/?code=XSJTV7XT` 在 `jichangvalue.blog` 中已禁用错误 CTA；建议同步核查其他 22 个含品牌数据库的旧站点，避免线上存在死链或异常跳转。
