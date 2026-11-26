import React from 'react';
import { View, Text, Image } from 'react-native';
import { Page, Button, s } from '../components/UI';
export default function Index({onStart}) {
 return <Page style={{justifyContent:'space-between'}}>
  <Text style={s.eyebrow}>MYAPP / MOBILE</Text>
  <View style={{alignItems:'center',gap:20}}>
   <Image source={require('../../assets/images/logo.png')} style={{width:112,height:112,borderRadius:28}} />
   <Text style={[s.heading,{textAlign:'center'}]}>MyApp Mobile</Text>
   <Text style={[s.body,{textAlign:'center'}]}>Organize seus projetos e acompanhe suas atividades em um só lugar.</Text>
   <Text style={{color:'#4F46E5',fontWeight:'700'}}>SIMPLIFIQUE SUA ROTINA</Text>
  </View>
  <View style={{gap:18}}><Button title="Começar agora" onPress={onStart}/><Text style={[s.body,{textAlign:'center',fontSize:12}]}>MyApp © 2026</Text></View>
 </Page>;
}
