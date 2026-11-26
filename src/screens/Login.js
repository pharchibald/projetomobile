import React, {useState} from 'react';
import {Text, TextInput, View, StyleSheet, Pressable} from 'react-native';
import {Page, Button, s} from '../components/UI';
export default function Login({onBack,onSuccess}) {
 const [email,setEmail]=useState('');
 const [password,setPassword]=useState('');
 const [error,setError]=useState('');
 const [show,setShow]=useState(false);
 function login(){
  if(!email.trim() || !password.trim()){setError('Preencha o e-mail e a senha.');return;}
  if(email.trim().toLowerCase() !== 'aluno@teste.com' || password !== '123456'){setError('E-mail ou senha incorretos.');return;}
  setError('');onSuccess();
 }
 return <Page style={{justifyContent:'center'}}>
  <Text style={s.eyebrow}>ACESSO / 01</Text>
  <Text style={s.heading}>Bem-vindo!</Text><Text style={s.body}>Acesse sua conta para continuar.</Text>
  <Text style={styles.label}>E-mail</Text>
  <TextInput accessibilityLabel="E-mail" style={styles.input} placeholder="Seu e-mail" placeholderTextColor="#94A3B8" keyboardType="email-address" autoCapitalize="none" autoCorrect={false} value={email} onChangeText={v=>{setEmail(v);setError('');}}/>
  <Text style={styles.label}>Senha</Text>
  <View style={styles.password}><TextInput accessibilityLabel="Senha" style={{flex:1,color:'#0F172A',fontSize:16,paddingVertical:14}} placeholder="Sua senha" placeholderTextColor="#94A3B8" secureTextEntry={!show} autoCapitalize="none" value={password} onChangeText={v=>{setPassword(v);setError('');}}/><Pressable accessibilityRole="button" onPress={()=>setShow(!show)}><Text style={{color:'#4F46E5',fontWeight:'700'}}>{show?'Ocultar':'Mostrar'}</Text></Pressable></View>
  {!!error && <Text accessibilityRole="alert" style={{color:'#B91C1C',backgroundColor:'#FEE2E2',padding:12,borderRadius:10}}>{error}</Text>}
  <Button title="Entrar" onPress={login}/><Button title="Voltar" onPress={onBack} secondary/>
 </Page>;
}
const styles=StyleSheet.create({label:{fontSize:14,fontWeight:'700',color:'#0F172A'},input:{backgroundColor:'white',borderWidth:1,borderColor:'#CBD5E1',borderRadius:14,padding:15,fontSize:16,color:'#0F172A'},password:{flexDirection:'row',alignItems:'center',backgroundColor:'white',borderWidth:1,borderColor:'#CBD5E1',borderRadius:14,paddingHorizontal:15,gap:10}});
