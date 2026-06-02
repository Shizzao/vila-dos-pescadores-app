import React, { useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, TextInput, Alert, StyleSheet } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useApp } from '../contexts/AppContext';
import { Card, STitle, BigBtn } from '../components/shared';

export default function ProfileScreen() {
  const { user, logout, updateProfile, photos, products } = useApp();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name||'');

  const pickAvatar = async () => {
    const r = await ImagePicker.launchImageLibraryAsync({mediaTypes:['images'],allowsEditing:true,aspect:[1,1],quality:0.7});
    if(!r.canceled) await updateProfile({avatar:r.assets[0].uri});
  };

  const saveName = async () => {
    if(!name.trim()){Alert.alert('Atenção','Digite seu nome.');return;}
    await updateProfile({name:name.trim()});
    setEditing(false);
  };

  const handleLogout = () => {
    Alert.alert('Sair?','Deseja sair da sua conta?',[{text:'Cancelar'},{text:'Sair',style:'destructive',onPress:logout}]);
  };

  const myPhotos = photos.filter(p=>p.userId===user?.id).length;
  const myProducts = products.filter(p=>p.userId===user?.id).length;

  return (
    <ScrollView style={s.c} contentContainerStyle={s.p}>
      <STitle>Meu Perfil</STitle>
      <Card style={{alignItems:'center',padding:30,marginTop:12}}>
        <TouchableOpacity onPress={pickAvatar}>
          {user?.avatar?<Image source={{uri:user.avatar}} style={s.avatar}/>:<View style={s.avatarEmpty}><Text style={{fontSize:40}}>👤</Text></View>}
          <View style={s.cameraBadge}><Text style={{fontSize:14}}>📷</Text></View>
        </TouchableOpacity>
        {editing?(
          <View style={{width:'100%',marginTop:16}}>
            <TextInput style={s.nameInput} value={name} onChangeText={setName} placeholder="Seu nome" />
            <View style={{flexDirection:'row',gap:10,justifyContent:'center',marginTop:10}}>
              <TouchableOpacity onPress={saveName} style={[s.sm,{backgroundColor:'#1e8449'}]}><Text style={s.smTxt}>Salvar</Text></TouchableOpacity>
              <TouchableOpacity onPress={()=>{setEditing(false);setName(user?.name||'');}} style={[s.sm,{backgroundColor:'#888'}]}><Text style={s.smTxt}>Cancelar</Text></TouchableOpacity>
            </View>
          </View>
        ):(
          <TouchableOpacity onPress={()=>setEditing(true)} style={{marginTop:16}}>
            <Text style={{fontSize:24,fontWeight:'800',color:'#1a1a2e'}}>{user?.name}</Text>
            <Text style={{fontSize:14,color:'#2471a3',textAlign:'center',marginTop:4}}>✏️ Editar nome</Text>
          </TouchableOpacity>
        )}
        <Text style={{fontSize:14,color:'#888',marginTop:8}}>{user?.email}</Text>
        {user?.isAdmin&&<View style={{backgroundColor:'#d4a84a',paddingHorizontal:14,paddingVertical:5,borderRadius:20,marginTop:10}}><Text style={{color:'#fff',fontWeight:'800',fontSize:12}}>ADMINISTRADOR</Text></View>}
      </Card>

      <View style={{flexDirection:'row',gap:12,marginTop:16}}>
        <Card style={{flex:1,alignItems:'center',padding:20}}>
          <Text style={{fontSize:28,fontWeight:'900',color:'#1a5276'}}>{myPhotos}</Text>
          <Text style={{fontSize:14,color:'#888',marginTop:4}}>Fotos</Text>
        </Card>
        <Card style={{flex:1,alignItems:'center',padding:20}}>
          <Text style={{fontSize:28,fontWeight:'900',color:'#1a5276'}}>{myProducts}</Text>
          <Text style={{fontSize:14,color:'#888',marginTop:4}}>Anúncios</Text>
        </Card>
      </View>

      <BigBtn label="Sair da Conta" onPress={handleLogout} color="#cb4335" icon="🚪" />
    </ScrollView>
  );
}
const s = StyleSheet.create({
  c:{flex:1,backgroundColor:'#f4f5f7'},p:{padding:16,paddingBottom:100},
  avatar:{width:100,height:100,borderRadius:50,borderWidth:3,borderColor:'#d4e6f1'},
  avatarEmpty:{width:100,height:100,borderRadius:50,backgroundColor:'#e8f4fc',alignItems:'center',justifyContent:'center'},
  cameraBadge:{position:'absolute',bottom:0,right:0,backgroundColor:'#fff',width:32,height:32,borderRadius:16,alignItems:'center',justifyContent:'center',shadowColor:'#000',shadowOpacity:0.15,shadowRadius:4,elevation:3},
  nameInput:{backgroundColor:'#f0f0f0',borderRadius:14,padding:16,fontSize:18,color:'#333',textAlign:'center'},
  sm:{paddingHorizontal:20,paddingVertical:12,borderRadius:12},smTxt:{color:'#fff',fontSize:15,fontWeight:'700'},
});
