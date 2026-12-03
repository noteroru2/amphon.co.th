// Public contract only. No access to Hub or private image storage.
const ID=/^[a-f0-9]{32}$/,HASH=/^[a-f0-9]{64}$/
const brands=['acer','asus','dell','hp','lenovo','apple','other']
const provinces=['อุบลราชธานี','ขอนแก่น','ชลบุรี','กรุงเทพมหานคร','นครราชสีมา','จันทบุรี']
export const methodLabels=Object.freeze({STORE:'รับซื้อหน้าร้าน',ON_SITE:'นัดรับซื้อหน้างาน',SHIPPING:'รับซื้อผ่านการจัดส่ง',CORPORATE_ON_SITE:'รับซื้อหน้างานองค์กร'})
const main='/บริการ/รับซื้อโน๊ตบุ๊ค'
const keys=(o,expected)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).sort().join(',')===expected.slice().sort().join(',')
const fail=()=>{throw Error('INVALID_PUBLIC_PURCHASE_MANIFEST')}
function text(s,max,min=0){return typeof s==='string'&&s.length>=min&&s.length<=max&&s===s.trim()&&!/[\x00-\x1f\x7f<>{}\[\]\\\x60]|https?:|www\.|@|(?:\+66|0[689])[\d .-]{8,13}|\b\d{10,}\b|(?:serial|imei|เลขบัญชี|บัตรประชาชน|เลขเครื่อง|ที่อยู่ลูกค้า)/iu.test(s)}
export function allowedTargets(c){
 const result=[main]
 if(c.brand==='apple')result.push('/บริการ/รับซื้อ-macbook')
 else if(c.brand!=='other')result.push('/บริการ/รับซื้อ-notebook-'+c.brand)
 if(c.method!=='SHIPPING'&&['อุบลราชธานี','ขอนแก่น'].includes(c.province))result.push('/รับซื้อ/รับซื้อโน๊ตบุ๊ค-'+c.province)
 return result
}
export function validateManifest(input){
 if(!keys(input,['version','cards'])||input.version!==2||!Array.isArray(input.cards)||input.cards.length>100)fail()
 const ids=new Set(),hashes=new Set()
 for(const c of input.cards){
  if(!keys(c,['id','category','brand','month','province','method','title','specs','condition','summary','quantity','image','targets'])||!ID.test(c.id)||ids.has(c.id)||c.category!=='notebook'||!brands.includes(c.brand)||!/^\d{4}-(?:0[1-9]|1[0-2])$/.test(c.month)||!provinces.includes(c.province)||!Object.hasOwn(methodLabels,c.method)||c.method==='STORE'&&c.province!=='อุบลราชธานี'||!text(c.title,100,2)||c.brand==='apple'&&!/^(?:apple\s+)?macbook\b/i.test(c.title)||!text(c.specs,180,2)||!text(c.condition,120)||!text(c.summary,280,2)||!Number.isSafeInteger(c.quantity)||c.quantity<1||c.quantity>10000)fail()
  if(!keys(c.image,['sha256','width','height'])||!HASH.test(c.image.sha256)||hashes.has(c.image.sha256)||!Number.isInteger(c.image.width)||!Number.isInteger(c.image.height)||c.image.width<1||c.image.width>1400||c.image.height<1||c.image.width*c.image.height>25000000)fail()
  if(!Array.isArray(c.targets)||c.targets.length<1||c.targets.length>3||new Set(c.targets).size!==c.targets.length||!c.targets.includes(main)||c.targets.some(p=>!allowedTargets(c).includes(p)))fail()
  ids.add(c.id);hashes.add(c.image.sha256)
 }
 return input.cards.slice().sort((a,b)=>b.month.localeCompare(a.month)||a.id.localeCompare(b.id))
}
export function cardsForPage(cards,path){return cards.filter(c=>c.targets.includes(path)).slice(0,6)}
export function imageHref(card){if(!ID.test(card.id)||!HASH.test(card.image.sha256))fail();return '/api/evidence-image/'+card.id+'/'+card.image.sha256+'.webp'}
export function galleryPaths(cards){return cards.length?[{params:{slug:undefined},props:{cards}}]:[]}
