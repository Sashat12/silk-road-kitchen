import {Text,TextInput,View} from 'react-native'
import {useState,useCallback} from 'react'
import {router,useFocusEffect} from 'expo-router'
import {Page,Button,s,rust} from '../ui'
import {dates,day,hours,loadBookings,findFreeTable,Booking,setDraft,draft} from '../service'
export default function TableScreen(){
 const [days]=useState(dates)
 const [date,D]=useState(draft?.date??days.slice(1).find(x=>day(x).startsWith('Fri'))??days[1])
 const [time,T]=useState(draft?.time??'19:00')
 const [guests,G]=useState(draft?.guests??4)
 const [name,N]=useState(draft?.customer.name??''),[phone,P]=useState(draft?.customer.phone??'')
 const [all,A]=useState<Booking[]>([]),[ready,R]=useState(false),[error,E]=useState('')
 useFocusEffect(useCallback(()=>{loadBookings().then(b=>{A(b);R(true)}).catch(()=>E('Cannot read bookings. Please try again.'))},[]))
 const slot={date,time,guests},free=findFreeTable(slot,all)
 const other=hours.slice().sort((a,b)=>Math.abs(parseInt(a)-parseInt(time))-Math.abs(parseInt(b)-parseInt(time))).find(t=>findFreeTable({...slot,time:t},all))
 const i=days.indexOf(date)
 function next(){
 if(!name.trim()||!/^\+?\d{7,15}$/.test(phone.replace(/[ ()-]/g,'')))return E('Enter your name and a phone number with 7–15 digits.')
 setDraft({...slot,customer:{name:name.trim(),phone}})
 router.push('/order')
 }
 return <Page title="Book a table" tag="01   /   RESERVATION">
 <View style={s.row}><Button light title="‹" label="Previous day" disabled={!i} go={()=>D(days[i-1])}/><Text style={[s.label,{flex:1,textAlign:'center'}]}>{day(date)}</Text><Button light title="›" label="Next day" disabled={i===13} go={()=>D(days[i+1])}/></View>
 <View style={s.row}><Button light title="−" disabled={guests===1} go={()=>G(guests-1)}/><Text style={[s.label,{flex:1,textAlign:'center'}]}>{guests} {guests===1?'guest':'guests'}</Text><Button light title="+" disabled={guests===6} go={()=>G(guests+1)}/></View>
 <Text style={s.tag}>TASHKENT TIME</Text>
 <View style={[s.row,{flexWrap:'wrap',gap:6}]}>{hours.map(t=><View key={t} style={{width:'23%'}}><Button light={time!==t} title={t} go={()=>T(t)}/></View>)}</View>
 <Text style={[s.label,!free&&{color:rust}]}>{!ready?'Checking…':free?'Available at '+time:other?'Unavailable. Try '+other:'Unavailable. Try another day.'}</Text>
 <TextInput placeholder="Name" accessibilityLabel="Name" style={[s.card,s.label]} value={name} onChangeText={N}/>
 <TextInput placeholder="Phone" accessibilityLabel="Phone" style={[s.card,s.label]} keyboardType="phone-pad" value={phone} onChangeText={P}/>
 {!!error&&<Text style={{color:rust}}>{error}</Text>}
 <Button title="Continue" disabled={!ready||!free} go={next}/>
 </Page>
}
