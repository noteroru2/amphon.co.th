# Growth Sprint 01 — editorial proposal only (DRAFT / NO DEPLOY)

This is a review document, not a runtime change. Production content, routes, templates, dependencies, redirects, configuration, evidence approvals and integrations remain untouched. Base: `6e948017a4aabffc6d99d0da121d9ebc186952a2` (PR #90 merge). This public proposal intentionally excludes business analytics, customer data, internal ledger references and private evidence.

## Decision and sequencing

- Hold existing notebook, computer and MacBook content stable for the new production observation window. Do not overwrite the genuine, separately reviewed transaction examples. No new claims, prices, reviews or city branches.
- Pilot RAM and iPad conversion clarity on existing pages, only after a separate content-change review and scoped release approval. Preserve URL, canonical, H1, schema, sitemap, CTA tracking and link destinations. No additional landing pages.
- Retain the single real Ubon storefront. For other provinces, arrange assessment and handover only after confirming suitability. Never claim a branch or guaranteed pickup.
- B2B intake improvements must follow the existing inventory-list and ownership checks, not promise a price or collection before inspection.
- Cross-site changes are separate future PRs in their verified repositories. A shared template edit must not be applied merely to change one URL.

## Ready-to-review proposed replacements (not applied)

### RAM — existing service page

Source: `src/content/services/รับซื้อแรม.md`; base blob `9cb1114d59a7612349488c887249469256a57d3d`.

Current description:

```yaml
description: "รับซื้อแรม RAM มือสองทั้ง DDR3 DDR4 DDR5 สำหรับคอมพิวเตอร์ โน๊ตบุ๊ค และ Server ส่งรูปสติกเกอร์ รุ่น ความจุ บัส และจำนวนแผงเพื่อประเมินเบื้องต้น มีหน้าร้านจริงที่อุบลราชธานีและรองรับลูกค้าทั่วประเทศ"
```

Proposed description (retain existing title and H1; test snippet clarity rather than changing both together):

```yaml
description: "ขายแรม RAM มือสอง DDR3 DDR4 DDR5 แผงเดี่ยว ชุดคู่ หรือหลายแผง ส่งรูปสติกเกอร์ ความจุ บัส และจำนวนทาง LINE @webuy เพื่อประเมินเบื้องต้น มีหน้าร้านอุบลราชธานี"
```

Current CTA block:

```markdown
> **ต้องการขาย RAM เริ่มจากส่งรูปสติกเกอร์ก่อน**  
> ส่งรูปด้านหน้า–ด้านหลัง ความจุ บัส จำนวนแผง กล่องหรือหลักฐานประกันถ้ามี และแจ้งผลทดสอบล่าสุด  
> LINE: [@webuy](https://line.me/ti/p/~@webuy) | โทร: [064-257-9353](tel:+66642579353)
```

Proposed CTA block (same contact links; no price, response-time or unconditional purchase promise):

```markdown
> **ขาย RAM มือสอง — ส่งรูปสติกเกอร์เพื่อประเมินราคาเบื้องต้น**  
> 1) รูปแรมทั้งสองด้านและสติกเกอร์รุ่น 2) ความจุและบัสเท่าที่ทราบ 3) จำนวนแผง 4) สภาพหรือผลทดสอบล่าสุด  
> LINE: [@webuy](https://line.me/ti/p/~@webuy) | โทร: [064-257-9353](tel:+66642579353)
```

Keep existing B2B/whole-PC links. Do not add a second repetitive CTA. Validate wrapping at 360 and 390 pixels; ensure the original contact analytics remains intact. The exact description and CTA are independently reviewable options, not a requirement to publish two simultaneous changes. Prefer one experiment per page.

### iPad — service and supporting educational article

Service source: `src/content/services/รับซื้อ-ipad.md`; base blob `4d32e8aac7452ebea73f612d20e7378b663e3cdd`.

Keep existing title, H1 and all model/condition links. Existing guide is already linked near the intake checklist; do not duplicate it. Proposed replacement for the existing first contact block:

```markdown
> **ต้องการขาย iPad?** ส่งรุ่นหรือเลขโมเดล Axxxx ความจุ Wi-Fi/Cellular และรูปสภาพเครื่องก่อน  
> **LINE:** [@webuy](https://line.me/ti/p/~@webuy)  
> **โทร:** [064-257-9353](tel:+66642579353)  
> หน้าร้านจริงอยู่จังหวัดอุบลราชธานี ลูกค้าต่างจังหวัดส่งข้อมูลประเมินเบื้องต้นก่อนตกลงวิธีส่งมอบ
```

Current block starts with `> **LINE:**` and ends with the existing sentence on the real Ubon storefront and preliminary assessment. The replacement retains contact destinations and location truth.

Supporting article source: `src/content/blog/วิธีเช็กรุ่น-ipad-ว่าเป็น-gen-ไหน.md`; base blob `72799e511d186915688f9343607b9d64984049e0`. The first answer and existing model tables must stay intact. Existing seller-intent paragraph already links to the service:

```markdown
หากต้องการขายเครื่อง สามารถส่งรูปหน้า About พร้อมรูปสภาพเครื่องทาง LINE [@webuy](https://line.me/ti/p/~@webuy) เพื่อประเมินเบื้องต้น หรือดูรายละเอียดที่หน้า [รับซื้อ iPad มือสอง](/บริการ/รับซื้อ-ipad)
```

Proposed replacement:

```markdown
หากต้องการขาย iPad ให้จดเลขโมเดล Axxxx และความจุ หรือส่งรูปหน้า About โดยปิดบัง Serial Number, IMEI และข้อมูลบัญชีที่ไม่จำเป็น พร้อมรูปสภาพเครื่องทาง LINE [@webuy](https://line.me/ti/p/~@webuy) เพื่อประเมินเบื้องต้น หรือดูรายการข้อมูลที่ต้องเตรียมในหน้า [รับซื้อ iPad มือสอง](/บริการ/รับซื้อ-ipad)
```

Do not request passwords, verification codes or full device identifiers in public forms. If identifiers are necessary to verify ownership, collect them only through the established private intake process.

### Company computers — B2B

Source: `src/content/services/รับซื้อคอมบริษัท.md`; blob `63d92e193c46d8fc8585f8c4bde9adf72816204c`. Existing Inventory List, asset authority and data-management sections are sufficient foundations. Proposed short summary near the existing inventory list (not an additional page or new claim):

> ส่งรายการรุ่น/สเปก จำนวน สภาพ และจังหวัดที่เก็บเครื่องทาง LINE @webuy เพื่อประเมินเบื้องต้น หากมี Server, Network หรือ UPS รวมด้วย ให้แยกหมวดสินค้าในรายการก่อนคุยวิธีตรวจและส่งมอบ โดยผู้ประสานงานต้องได้รับสิทธิ์จำหน่ายทรัพย์สินจากองค์กร

Keep existing `/บริการ/รับซื้อสินค้าไอทีบริษัท`, `/บริการ/รับซื้อคอมยกล็อต` and `/บริการ/รับซื้อ-server-network` links. Avoid duplicate national Server ownership with network sites.

## Review-only queue: ten money pages

| Page | Editorial/UX action | Scope |
| --- | --- | --- |
| amphon.co.th /บริการ/รับซื้อคอมพิวเตอร์ | Protect baseline; later evaluate snippet intent and checklist above the fold; keep existing links to assembled PCs and B2B | observe first |
| amphon.co.th /บริการ/รับซื้อแรม | Description or intake CTA pilot above | proposed replacement |
| amphon.co.th /บริการ/รับซื้อคอมบริษัท | Short inventory summary; retain existing asset-authority, data safety and B2B links | proposed content |
| amphon.co.th /บริการ/รับซื้อโน๊ตบุ๊ค | Preserve reviewed cases and four-item intake; monitor post-release | observe first |
| amphon.co.th /บริการ/รับซื้อ-macbook | Preserve model links and account-lock guidance; confirm current model taxonomy before adding model names | observe first |
| amphon.co.th /บริการ/รับซื้อ-ipad | Clarify intake CTA; retain existing article/service link and model data | proposed replacement |
| webuy.in.th /services/buy-used-server/ | Slug-specific B2B intake (server model, CPU, RAM, storage, quantity, location); assess existing generated source and unsupported pickup/payment promises; no shared-template change until exact route mapping | separate repo |
| รับซื้ออุบล.com /บริการ/รับซื้อมือถือ-อุบล/ | Preserve local LINE @buyhub and ownership boundaries; check mobile CTA and local service truth, distinguish Android and iPhone without conflicting claims | separate repo |
| รับซื้อกล้องมือสอง.com /รับซื้อกล้อง/รับซื้อกล้องมือสอง-ขอนแ/ | Verify exact canonical route/source before any edit; proposed intake model, lens, shutter count when available, condition and handover by agreement; no branch claim | separate repo / mapping required |
| shop.amphon.co.th /collections/notebooks-for-study/ | Check current stock and historical qualifying stock; keep collection's stock-backed indexability and sold labels, clarify RAM/SSD selection and English-language intent only if supported | separate repo |

## Acceptance before any source change is applied

1. Confirm exact base and single matching anchors for each replacement, review truthful public facts; no private evidence, costs, fabricated purchase histories, extra locations or new routes.
2. Prepare focused source diff on a new isolated branch only; no merge, auto-approval, deployment or preview. Review any branch/PR-triggered integration and usage allowance first.
3. Run only scoped local/approved QA: frontmatter parse, H1/canonical/indexability, sitemap unchanged, internal links resolve, CTA tracking and mobile 360/390/768/1440; no real Places API calls (block endpoint and upstream in browser before navigation), no checkout or customer-data writes.
4. Do not classify clicks as confirmed leads, average Search Console position as live SERP rank, or rolling windows as causal uplift. Keep same exact date ranges, page/query and search segment; preserve incomplete data and confounding flags.
5. Keep release and owner verification separate. Existing review/history rows and publisher/central-deploy safeguards must remain unchanged.

Status: EDITORIAL_PROPOSAL_ONLY; runtime patch, build, live/browser QA and release NOT_RUN. No publication authorization implied.
