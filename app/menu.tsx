import {Image,Text,View,Pressable} from 'react-native'
import {router} from 'expo-router'
import {Page,Button,s} from '../ui'
import {menu,money} from '../menu'
export default function Menu(){
 return <Page title="Menu" tag="SILK ROAD KITCHEN">
 {[...new Set(menu.map(x=>x.category))].map(c=><View key={c} style={{gap:10}}>
 <Text style={s.tag}>{c.toUpperCase()}</Text>
 {menu.filter(x=>x.category===c).map(x=>
 <Pressable key={x.name} style={[s.row,s.card]} onPress={()=>router.push({pathname:'/dish',params:{name:x.name}})}>
 <Image source={x.photo} style={{width:82,height:82,borderRadius:12}}/>
 <View style={{flex:1,gap:5}}><Text style={s.label}>{x.name}</Text><Text style={s.small}>{money(x.priceUZS)}</Text></View><Text style={s.label}>›</Text>
 </Pressable>)}</View>)}
 <Button title="Book a table" go={()=>router.push('/table')}/>
 </Page>
}
