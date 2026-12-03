import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {validateManifest,cardsForPage,galleryPaths,imageHref} from '../src/lib/real-purchase-evidence.mjs'
const target='/บริการ/รับซื้อโน๊ตบุ๊ค'
const valid=()=>({version:2,cards:[{id:'a'.repeat(32),category:'notebook',brand:'lenovo',month:'2026-11',province:'อุบลราชธานี',method:'STORE',title:'Lenovo IdeaPad Gaming',specs:'Core i5 / GTX 1650 / RAM 8GB',condition:'มีรอยใช้งาน',summary:'ตรวจเปิดเครื่องและอุปกรณ์ก่อนตกลงรับซื้อ',quantity:1,image:{sha256:'b'.repeat(64),width:1200,height:900},targets:[target,'/บริการ/รับซื้อ-notebook-lenovo','/รับซื้อ/รับซื้อโน๊ตบุ๊ค-อุบลราชธานี']}]})
test('production manifest remains empty until trusted release pipeline exists',()=>{
 const m=JSON.parse(readFileSync('src/data/real-purchase-evidence.json','utf8'))
 assert.deepEqual(validateManifest(m),[]);assert.deepEqual(galleryPaths(m.cards),[])
})
test('synthetic card is shown only on exact reviewed paths',()=>{
 const cards=validateManifest(valid());assert.equal(cardsForPage(cards,target).length,1)
 assert.equal(cardsForPage(cards,'/รับซื้อ/รับซื้อโน๊ตบุ๊ค-ขอนแก่น').length,0)
 assert.equal(cardsForPage(cards,'/บริการ/รับซื้อ-notebook-asus').length,0)
 assert.equal(galleryPaths(cards).length,1);assert.equal(imageHref(cards[0]),'/api/evidence-image/'+'a'.repeat(32)+'/'+'b'.repeat(64)+'.webp')
})
for(const [name,edit] of [
 ['price',c=>c.price=5000],['internal id',c=>c.evidence_id='private'],['bad image',c=>c.image.url='https://private.example/x'],['private reference',c=>c.receipt='private'],['bad hash',c=>c.image.sha256='../private'],['phone',c=>c.summary='0812345678'],['external url',c=>c.title='https://example.com'],['wrong brand',c=>c.targets[1]='/บริการ/รับซื้อ-notebook-asus'],['wrong province',c=>c.targets[2]='/รับซื้อ/รับซื้อโน๊ตบุ๊ค-ขอนแก่น'],['shipping local',c=>c.method='SHIPPING'],['false store',c=>c.province='ขอนแก่น'],['quantity',c=>c.quantity=0],['wrong category',c=>c.category='camera'],['serial',c=>c.specs='Serial ABC'],['duplicate target',c=>c.targets[2]=target]
])test('reject '+name,()=>{const x=valid();edit(x.cards[0]);assert.throws(()=>validateManifest(x),/INVALID_PUBLIC_PURCHASE_MANIFEST/)})
test('duplicate case and derivative fail closed',()=>{const x=valid();x.cards.push({...x.cards[0]});assert.throws(()=>validateManifest(x));x.cards[1].id='c'.repeat(32);assert.throws(()=>validateManifest(x))})

test('Apple is only routed to notebook and existing MacBook parent; no invented local shipping page',()=>{
 const x=valid(),c=x.cards[0];Object.assign(c,{brand:'apple',title:'MacBook Neo',province:'จันทบุรี',method:'SHIPPING',targets:[target,'/บริการ/รับซื้อ-macbook']})
 const cards=validateManifest(x);assert.equal(cardsForPage(cards,'/บริการ/รับซื้อ-macbook').length,1)
 assert.equal(cardsForPage(cards,'/บริการ/รับซื้อ-macbook-air').length,0)
 c.targets[1]='/บริการ/รับซื้อ-notebook-apple';assert.throws(()=>validateManifest(x))
 c.targets[1]='/รับซื้อ/รับซื้อโน๊ตบุ๊ค-จันทบุรี';assert.throws(()=>validateManifest(x))
 c.targets[1]='/บริการ/รับซื้อ-macbook';c.title='iPad';assert.throws(()=>validateManifest(x))
})
