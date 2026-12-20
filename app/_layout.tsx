import {Slot,router,usePathname} from 'expo-router'
import {SafeAreaView} from 'react-native-safe-area-context'
import {View,Text,Pressable} from 'react-native'
import {cream,teal} from '../ui'
export default function Layout(){
 const path=usePathname()
 return <SafeAreaView style={{flex:1,backgroundColor:cream}}>
 <View style={{flex:1}}><Slot/></View>
 <View style={{flexDirection:'row',backgroundColor:'white'}}>
 {(['/', '/menu','/bookings'] as const).map((route,i)=>
 <Pressable key={route} onPress={()=>router.replace(route)} style={{flex:1,minHeight:64,alignItems:'center',justifyContent:'center',borderTopWidth:3,borderColor:path===route?teal:'#eee8df'}}>
 <Text style={{fontSize:15,fontWeight:'bold',color:path===route?teal:'#62736f'}}>{['Home','Menu','My Bookings'][i]}</Text></Pressable>)}
 </View></SafeAreaView>
}
