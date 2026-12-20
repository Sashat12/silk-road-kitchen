import {Text,View,Image} from 'react-native'
import {useState,useEffect} from 'react'
import {router} from 'expo-router'
import {menu,money} from '../menu'
import {draft,Booking,day,total,startTime,canOrder,confirmBooking} from '../service'
import {Page,Button,s,rust} from '../ui'
import {Summary} from '../Summary'
export default function Order(){
 const [counts,set]=useState(menu.map(()=>0))
 const [done,finish]=useState<Booking>(),[busy,B]=useState(false),[error,E]=useState('')
 const [now,tick]=useState(Date.now)
 useEffect(()=>{const timer=setInterval(()=>tick(Date.now()),10000);return ()=>clearInterval(timer)},[])
 if(done)return <Page title="Booking confirmed" tag="SILK ROAD KITCHEN">
 <Summary b={done}/><Button title="My Bookings" go={()=>router.replace('/bookings')}/>
 <Text style={s.small}>Demo booking saved on this device.</Text></Page>
 if(!draft)return <Page title="Choose a table" tag="RESERVATION"><Button title="Book a table" go={()=>router.replace('/table')}/></Page>
 const open=canOrder(draft,now)
 const items=menu.map((item,i)=>({item,quantity:counts[i]})).filter(x=>x.quantity>0)
 function change(index:number,amount:number){set(prev=>prev.map((q,i)=>index===i?Math.max(0,q+amount):q))}
 async function save(){
 B(true)
 try{finish(await confirmBooking(items))}
 catch(e){E(e instanceof Error?e.message:'Could not save. Try again.')}
 finally{B(false)}
 }
 return <Page title="Pre-order" tag="02   /   RESERVATION">
 <Text style={s.label}>{day(draft.date)}  ·  {draft.time}  ·  {draft.guests} {draft.guests===1?'guest':'guests'}</Text>
 <Text style={s.small}>{open?'Optional. Leave quantities at zero to book just the table.':'Less than two hours left. Only table bookings are available.'}</Text>
 {menu.map((x,i)=><View key={x.name} style={[s.row,s.card,{padding:9,gap:6,flexWrap:'wrap'}]}>
 <Image source={x.photo} style={{width:50,height:50,borderRadius:10}}/>
 <View style={{flex:1,minWidth:104}}><Text style={s.label}>{x.name}</Text><Text style={[s.small,{fontSize:14}]}>{money(x.priceUZS)}</Text></View>
 <Button light title="−" label={'Remove '+x.name} disabled={busy||counts[i]===0} go={()=>change(i,-1)}/>
 <Text style={s.label}>{counts[i]}</Text>
 <Button title="+" label={'Add '+x.name} disabled={busy||!open} go={()=>change(i,1)}/>
 </View>)}
 <Text style={s.label}>Total   {money(total(items))}</Text>
 {!!items.length&&<Text style={s.small}>Kitchen starts at {startTime(draft,items)}</Text>}
 {!!error&&<Text style={{color:rust}}>{error}</Text>}
 <Button title="Confirm booking" disabled={busy||(!open&&!!items.length)} go={save}/>
 <Button light title="Change table" disabled={busy} go={()=>router.replace('/table')}/>
 </Page>
}
