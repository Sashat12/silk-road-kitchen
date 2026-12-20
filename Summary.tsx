import {Text,View} from 'react-native'
import {Booking,day,startTime,total,subtotal} from './service'
import {money} from './menu'
import {s} from './ui'
export function Summary({b}:{b:Booking}){
 const items=b.preOrder?.items
 return <View style={s.card}>
 <Text style={s.tag}>{b.status.toUpperCase()}   /   {b.number}</Text>
 <Text style={s.label}>{day(b.date)}  ·  {b.time}</Text>
 <Text style={s.small}>Table {b.table.number}  ·  {b.guests} {b.guests===1?'guest':'guests'}  ·  {b.customer.name}</Text>
 {items?<>{items.map(x=><View key={x.item.name} style={s.row}><Text style={[s.small,{flex:1}]}>{x.quantity} × {x.item.name}</Text><Text style={s.small}>{money(subtotal(x))}</Text></View>)}
 <Text style={s.label}>Total   {money(total(items))}</Text>
 {b.status==='confirmed'&&<Text style={s.small}>Kitchen starts at {startTime(b,items)}</Text>}</>:<Text style={s.small}>Table only</Text>}
 </View>
}
