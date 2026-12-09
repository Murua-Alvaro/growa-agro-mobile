import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
const sections = [
  {id:'inicio', title:'Inicio', label:'01', description:'Inteligencia agrícola territorial'},
  {id:'produccion', title:'Producción', label:'02', description:'Rendimiento, superficie y producción'},
  {id:'riesgo', title:'Riesgo', label:'03', description:'Pronósticos y condiciones climáticas'},
  {id:'parcelas', title:'Parcelas', label:'04', description:'Monitoreo de unidades productivas'}
];
function Dashboard(){
  const [tab,setTab]=useState('inicio');
  const [crop,setCrop]=useState('Maíz');
  const current=sections.find(s=>s.id===tab);
  return <SafeAreaView style={s.safe}>
    <StatusBar barStyle="dark-content" />
    <View style={s.top}><View><Text style={s.logo}>growa<Text style={{color:'#477649'}}>.</Text></Text><Text style={s.eyebrow}>AGRICULTURAL INTELLIGENCE</Text></View><View style={s.tag}><Text style={s.tagText}>DESARROLLO</Text></View></View>
    <ScrollView contentContainerStyle={s.content}>
      <Text style={s.eyebrow}>GROWA AGRO / {current.label}</Text>
      <Text style={s.heading}>{current.title==='Inicio'?'Inteligencia del campo':current.title}</Text>
      <Text style={s.copy}>{current.description}. Aplicación móvil en desarrollo.</Text>
      <View style={s.panel}><Text style={s.panelTitle}>Selecciona un cultivo</Text><View style={s.chips}>{['Maíz','Mango','Frijol','Trigo'].map(x=><Pressable key={x} accessibilityRole="button" accessibilityState={{selected:crop===x}} onPress={()=>setCrop(x)} style={[s.chip,crop===x&&s.activeChip]}><Text style={[s.chipText,crop===x&&s.activeText]}>{x}</Text></Pressable>)}</View><Text style={s.muted}>Selección: {crop}</Text></View>
      <View style={s.notice}><Text style={s.panelTitle}>Sin conexión de datos</Text><Text style={s.copy}>La API agrícola aún no está configurada. No se muestran estimaciones ni predicciones ficticias.</Text></View>
      {tab==='inicio'&&sections.slice(1).map(x=><Pressable key={x.id} style={s.link} onPress={()=>setTab(x.id)} accessibilityRole="button"><View style={{flex:1}}><Text style={s.panelTitle}>{x.title}</Text><Text style={s.muted}>{x.description}</Text></View><Text style={{fontSize:22}}>›</Text></Pressable>)}
    </ScrollView>
    <View style={s.nav}>{sections.map(x=><Pressable key={x.id} accessibilityRole="tab" accessibilityState={{selected:tab===x.id}} onPress={()=>setTab(x.id)} style={[s.navItem,tab===x.id&&s.navSelected]}><Text style={[s.navText,tab===x.id&&s.navActive]}>{x.title}</Text></Pressable>)}</View>
  </SafeAreaView>;
}
export default function App(){return <SafeAreaProvider><Dashboard/></SafeAreaProvider>;}
const s=StyleSheet.create({
 safe:{flex:1,backgroundColor:'#f6f7f3'},top:{paddingHorizontal:22,paddingVertical:14,flexDirection:'row',alignItems:'center',justifyContent:'space-between',borderBottomWidth:1,borderColor:'#dfe3db'},logo:{fontSize:34,fontWeight:'900',letterSpacing:-2,color:'#17241b'},eyebrow:{fontSize:10,fontWeight:'800',letterSpacing:1.2,color:'#56655b'},tag:{padding:7,borderRadius:5,backgroundColor:'#e4e9dd'},tagText:{fontSize:9,fontWeight:'700',color:'#344d39'},content:{padding:22,gap:16,maxWidth:720,width:'100%',alignSelf:'center'},heading:{fontSize:34,fontWeight:'800',letterSpacing:-1.4,color:'#17241b'},copy:{fontSize:15,lineHeight:22,color:'#546158'},panel:{padding:18,borderRadius:14,backgroundColor:'#fff',borderWidth:1,borderColor:'#dfe3db',gap:12},panelTitle:{fontSize:17,fontWeight:'700',color:'#18231b'},chips:{flexDirection:'row',flexWrap:'wrap',gap:8},chip:{borderWidth:1,borderColor:'#d5ddd1',paddingHorizontal:13,paddingVertical:10,borderRadius:7},activeChip:{backgroundColor:'#23462e',borderColor:'#23462e'},chipText:{color:'#344d39',fontWeight:'600'},activeText:{color:'#fff'},muted:{fontSize:13,lineHeight:19,color:'#647268'},notice:{padding:16,borderRadius:10,borderWidth:1,borderColor:'#c9d2c5',gap:7},link:{flexDirection:'row',alignItems:'center',padding:17,gap:8,borderRadius:12,backgroundColor:'#fff',borderWidth:1,borderColor:'#dfe3db'},nav:{flexDirection:'row',borderTopWidth:1,borderColor:'#dfe3db',backgroundColor:'#fff',paddingHorizontal:8},navItem:{flex:1,alignItems:'center',paddingVertical:17,borderTopWidth:2,borderColor:'transparent'},navSelected:{borderColor:'#23462e'},navText:{fontSize:12,fontWeight:'600',color:'#647268'},navActive:{color:'#23462e',fontWeight:'800'}
});
