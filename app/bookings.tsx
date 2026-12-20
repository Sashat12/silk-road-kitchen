import {useState,useCallback} from 'react'
import {Text,View} from 'react-native'
import {router,useFocusEffect} from 'expo-router'
import {Page,Button,s} from '../ui'
import {Booking,loadBookings,cancel,arrival} from '../service'
import {Summary} from '../Summary'
export default function MyBookings(){
 const [all,set]=useState<Booking[]>(),[ask,A]=useState(''),[error,E]=useState(''),[busy,B]=useState(false)
 useFocusEffect(useCallback(()=>{loadBookings().then(set).catch(()=>E('Unable to load bookings.'))},[]))
 async function remove(number:string){
 B(true)
 try{set(await cancel(number));A('')}
 catch{E('Could not cancel. Try again.')}
 finally{B(false)}
 }
 return <Page title="My Bookings" tag="SILK ROAD KITCHEN">
 {!!error&&<Text style={s.small}>{error}</Text>}
 {all?.length===0&&<Text style={s.small}>No bookings yet.</Text>}
 {all?.map(b=><View key={b.number} style={{gap:10}}>
 <Summary b={b}/>
 {b.status==='confirmed'&&arrival(b)>Date.now()&&(ask===b.number?
 <><Text style={s.label}>Cancel this table and any pre-order?</Text>
 <Button title="Keep booking" disabled={busy} go={()=>A('')}/>
 <Button light title="Yes, cancel" disabled={busy} go={()=>remove(b.number)}/></>:
 <Button light title="Cancel booking" disabled={busy} go={()=>A(b.number)}/>)}
 </View>)}
 <Button title="Book a table" go={()=>router.push('/table')}/>
 </Page>
}
