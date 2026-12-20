import {StyleSheet,Pressable,Text,ScrollView,View,Platform} from 'react-native'
import {ReactNode} from 'react'
export const teal='#07534c',ink='#163932',rust='#a43e1d',cream='#fffaf1'
export const s=StyleSheet.create({
 row:{flexDirection:'row',alignItems:'center',gap:10},
 title:{fontSize:34,fontFamily:Platform.OS==='ios'?'Georgia':'serif',fontWeight:'bold',color:ink},
 label:{fontSize:18,color:ink,fontWeight:'600'},
 small:{fontSize:16,color:'#49615a',lineHeight:22},
 card:{padding:14,borderRadius:18,backgroundColor:'white',borderColor:'#e4dfd3',borderWidth:1,gap:10},
 tag:{letterSpacing:2,fontSize:13,color:rust,fontWeight:'bold'},
 button:{minHeight:56,minWidth:48,justifyContent:'center',alignItems:'center',paddingHorizontal:12,borderRadius:14,borderColor:teal,borderWidth:1}
})
export function Button({title,go,light=false,disabled=false,label}:{title:string,go:()=>void,light?:boolean,disabled?:boolean,label?:string}){
 return <Pressable accessibilityRole="button" accessibilityLabel={label||title} disabled={disabled} onPress={go} style={({pressed})=>[s.button,{backgroundColor:light?cream:teal,opacity:disabled?.42:pressed?.7:1}]}>
 <Text style={[s.label,{color:light?teal:'white'}]}>{title}</Text></Pressable>
}
export function Page({title,tag,children}:{title:string,tag:string,children:ReactNode}){
 return <ScrollView keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets contentContainerStyle={{padding:20,gap:15,maxWidth:540,width:'100%',alignSelf:'center',paddingBottom:36}}>
 <Text style={s.tag}>{tag}</Text><Text style={s.title}>{title}</Text>{children}</ScrollView>
}
