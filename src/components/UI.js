import React from 'react';
import { Text, Pressable, StyleSheet, ScrollView } from 'react-native';
export const colors = {primary:'#4F46E5', ink:'#0F172A', muted:'#64748B', background:'#F8FAFC'};
export function Button({title,onPress,secondary=false}) {
  return <Pressable accessibilityRole="button" onPress={onPress} style={({pressed})=>[s.button,secondary && s.secondary,{opacity:pressed?0.75:1}]}><Text style={[s.label,secondary && {color:colors.primary}]}>{title}</Text></Pressable>;
}
export function Page({children,style}) {return <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={[s.page,style]}>{children}</ScrollView>;}
export const s = StyleSheet.create({page:{flexGrow:1,padding:26,gap:16},button:{backgroundColor:colors.primary,borderRadius:16,padding:17,alignItems:'center'},secondary:{backgroundColor:'transparent',borderWidth:1,borderColor:'#C7D2FE'},label:{color:'white',fontSize:16,fontWeight:'700'},heading:{fontSize:32,fontWeight:'800',color:colors.ink,letterSpacing:-1},body:{fontSize:16,lineHeight:24,color:colors.muted},eyebrow:{fontSize:12,fontWeight:'800',letterSpacing:2,color:colors.primary}});
