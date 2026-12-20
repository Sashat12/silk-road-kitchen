import {Image,Text} from 'react-native'
import {router,useLocalSearchParams} from 'expo-router'
import {Page,Button,s} from '../ui'
import {menu,money} from '../menu'
export default function Dish(){
 const {name}=useLocalSearchParams()
 const dish=menu.find(x=>x.name===name)??menu[0]
 return <Page title={dish.name} tag="DISH DETAILS">
 <Image source={dish.photo} style={{width:'100%',aspectRatio:1.25,borderRadius:22}}/>
 <Text style={s.label}>{money(dish.priceUZS)}   ·   {dish.prepMinutes} min</Text>
 <Text style={s.small}>{dish.description}</Text>
 <Button title="Book a table" go={()=>router.push('/table')}/>
 <Button light title="Back to menu" go={()=>router.replace('/menu')}/>
 </Page>
}
