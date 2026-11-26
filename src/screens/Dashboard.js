import React from 'react';
import {Text, View, StyleSheet} from 'react-native';
import {Page, Button, s} from '../components/UI';
const indicators=[{name:'Projetos',value:12,color:'#4F46E5',bg:'#EEF2FF',symbol:'P'},{name:'Atividades',value:25,color:'#B45309',bg:'#FFF7ED',symbol:'A'},{name:'Concluídas',value:18,color:'#047857',bg:'#ECFDF5',symbol:'✓'}];
export default function Dashboard({onLogout}) {
 return <Page>
  <Text style={s.eyebrow}>VISÃO GERAL / 02</Text><Text style={s.heading}>Meu Dashboard</Text>
  <Text style={s.body}>Olá! Este aplicativo recebeu uma atualização.</Text>
  <Text style={{fontWeight:'700',fontSize:18,color:'#0F172A',marginTop:12}}>Seus indicadores</Text>
  {indicators.map(item=><View key={item.name} style={styles.card}><View style={[styles.symbol,{backgroundColor:item.bg}]}><Text style={{fontSize:23,fontWeight:'800',color:item.color}}>{item.symbol}</Text></View><View style={{flex:1}}><Text style={s.body}>{item.name}</Text><Text style={{fontSize:34,fontWeight:'800',color:item.color}}>{item.value}</Text></View></View>)}
  <View style={{flex:1,minHeight:12}}/><Button title="Sair" onPress={onLogout} secondary/>
 </Page>;
}
const styles=StyleSheet.create({card:{flexDirection:'row',alignItems:'center',gap:18,padding:20,borderRadius:20,backgroundColor:'white',borderWidth:1,borderColor:'#E2E8F0'},symbol:{width:58,height:58,borderRadius:16,alignItems:'center',justifyContent:'center'}});
