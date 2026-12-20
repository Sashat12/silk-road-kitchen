// Run the actual service against a fresh in-memory storage adapter.
const ts=require('typescript'),assert=require('node:assert/strict')
const source=require('fs').readFileSync('service.ts','utf8')
const js=ts.transpile(source,{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022})
let data=null
const storage={getItem:async()=>data,setItem:async(k,v)=>{data=v}}
const api={}
new Function('exports','require',js)(api,()=>({default:storage}))
async function test(){
 const slot={date:api.dates()[5],time:'19:00',guests:4,customer:{name:'Test',phone:'0000000'}}
 const cutoff=api.arrival(slot)-7200000
 assert(api.canOrder(slot,cutoff))
 assert(!api.canOrder(slot,cutoff+60000))
 const lines=[{item:{name:'Plov',priceUZS:55000,prepMinutes:60},quantity:1},{item:{name:'Achichuk',priceUZS:18000,prepMinutes:10},quantity:2}]
 assert.equal(api.total(lines),91000)
 api.setDraft(slot)
 const b=await api.confirmBooking(lines)
 assert.equal(b.table.number,2)
 const [ticket]=api.kitchenTickets(await api.loadBookings())
 assert.equal(ticket.start,'18:00')
 assert.equal(ticket.dishes[1].quantity,2)
 api.setDraft(slot)
 const second=await api.confirmBooking([])
 assert.equal(second.table.number,3)
 assert.equal(second.preOrder,undefined)
 assert(!api.findFreeTable(slot,await api.loadBookings()))
 const after=await api.cancel(b.number)
 assert.equal(api.findFreeTable(slot,after).number,2)
 assert.equal(api.kitchenTickets(after).length,0)
 console.log('Booking checks passed')
}
test()

