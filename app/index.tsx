import {Image,Text,View} from 'react-native'
import {router} from 'expo-router'
import {Page,Button,s} from '../ui'
export default function Home(){
 return <Page tag="TASHKENT   /   UZBEKISTAN" title="Silk Road Kitchen">
 <Image source={require('../assets/plov.jpg')} style={{width:'100%',aspectRatio:1.22,borderRadius:24}}/>
 <View style={[s.row,{justifyContent:'space-between'}]}><Text style={s.label}>Open daily</Text><Text style={s.label}>11:00–23:00</Text></View>
 <Text style={s.small}>Reserve your table and order at least two hours ahead to have your meal ready on arrival.</Text>
 <Button title="Book a table" go={()=>router.push('/table')}/>
 <Button light title="View menu" go={()=>router.push('/menu')}/>
 </Page>
}
