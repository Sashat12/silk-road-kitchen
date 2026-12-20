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
