import AsyncStorage from '@react-native-async-storage/async-storage'
import type {MenuItem} from './menu'
export type Customer={name:string,phone:string}
export type Slot={date:string,time:string,guests:number}
export type Table={number:number,seats:number}
export type OrderItem={item:MenuItem,quantity:number}
export type PreOrder={items:OrderItem[]}
export type Booking=Slot & {number:string,customer:Customer,table:Table,status:'requested'|'confirmed'|'cancelled',preOrder?:PreOrder}
export const tables:Table[]=[{number:1,seats:2},{number:2,seats:4},{number:3,seats:6}]
export const hours=Array.from({length:12},(_,i)=>(11+i)+':00')
export const dates=()=>Array.from({length:14},(_,i)=>new Date(Date.now()+5*3600000+i*86400000).toISOString().slice(0,10))
export const day=(date:string)=>new Date(date+'T12:00Z').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'})
export const arrival=(slot:Slot)=>Date.parse(slot.date+'T'+slot.time+':00+05:00')
export const key='silk-road-v1'
export async function loadBookings():Promise<Booking[]>{
 return JSON.parse(await AsyncStorage.getItem(key)??'[]')
}
export function isFree(table:Table,slot:Slot,all:Booking[]){
 return slot.time!=='20:00' && !all.some(b=>b.table.number===table.number && b.date===slot.date && b.time===slot.time && b.status!=='cancelled')
}
export function findFreeTable(slot:Slot,all:Booking[]){
 if(arrival(slot)<=Date.now())return
 return tables.find(t=>t.seats>=slot.guests && isFree(t,slot,all))
}
export let draft:(Slot & {customer:Customer})|undefined
export function setDraft(value:typeof draft){draft=value}
export function canOrder(slot:Slot,now=Date.now()){return arrival(slot)-now>=7200000}
export const subtotal=(line:OrderItem)=>line.quantity*line.item.priceUZS
export const total=(items:OrderItem[])=>items.reduce((sum,line)=>sum+subtotal(line),0)
export function startTime(slot:Slot,items:OrderItem[]){
 const minutes=Math.max(...items.map(x=>x.item.prepMinutes))
 return new Date(arrival(slot)+5*3600000-minutes*60000).toISOString().slice(11,16)
}
export async function confirmBooking(items:OrderItem[]){
 if(!draft)throw Error('Choose a table first.')
 const all=await loadBookings(),table=findFreeTable(draft,all)
 if(!table)throw Error('Choose another time.')
 if(items.length&&!canOrder(draft))throw Error('Pre-order closed. Remove dishes or change time.')
 const booking:Booking={...draft,table,number:'SR'+Date.now().toString(36).toUpperCase(),status:'requested'}
 if(items.length)booking.preOrder={items}
 booking.status='confirmed'
 await AsyncStorage.setItem(key,JSON.stringify([booking,...all]))
 setDraft(undefined)
 return booking
}
// Each confirmed pre-order is a local ticket for the simulated kitchen.
export function kitchenTickets(all:Booking[]){
 return all.flatMap(b=>b.status==='confirmed'&&b.preOrder?[{
 number:b.number,date:b.date,table:b.table.number,start:startTime(b,b.preOrder.items),
 dishes:b.preOrder.items.map(x=>({name:x.item.name,quantity:x.quantity}))
 }]:[])
}
export async function cancel(number:string){
 const all=await loadBookings()
 const next=all.map(b=>b.number===number?{...b,status:'cancelled' as const}:b)
 await AsyncStorage.setItem(key,JSON.stringify(next))
 return next
}
