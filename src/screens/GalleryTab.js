import React, { useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, TextInput, Alert, Modal, StyleSheet } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useApp } from '../contexts/AppContext';
import { Card, STitle, SSub, BigBtn } from '../components/shared';

export default function GalleryTab() {
  const { photos, addPhoto, editPhoto, deletePhoto, canEdit, user } = useApp();
  const [showPost, setShowPost] = useState(false);
  const [editId, setEditId] = useState(null);
  const [caption, setCaption] = useState('');
  const [imgUri, setImgUri] = useState(null);

  const pickAndPost = async () => {
    const r = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, quality: 0.8 });
    if (!r.canceled) { setImgUri(r.assets[0].uri); setShowPost(true); }
  };

  const handlePost = async () => {
    if (!imgUri) return;
    await addPhoto(imgUri, caption);
    setShowPost(false); setCaption(''); setImgUri(null);
  };

  const handleEdit = async () => {
    await editPhoto(editId, caption);
    setEditId(null); setCaption('');
  };

  const handleDelete = (id) => {
    Alert.alert('Apagar foto?', 'Essa ação não pode ser desfeita.', [
      { text: 'Cancelar' },
      { text: 'Apagar', style: 'destructive', onPress: async () => {
        const ok = await deletePhoto(id);
        if (!ok) Alert.alert('Erro', 'Você não tem permissão para apagar esta foto.');
      }},
    ]);
  };

  const startEdit = (photo) => {
    setEditId(photo.id); setCaption(photo.caption || '');
  };

  return (
    <View style={s.c}>
      <ScrollView contentContainerStyle={s.p}>
        <STitle>Galeria da Comunidade</STitle>
        <SSub>Fotos e memórias da nossa Vila</SSub>
        <BigBtn label="📷  Postar Nova Foto" onPress={pickAndPost} />

        {photos.length === 0 && (
          <Card style={{marginTop:20,alignItems:'center',padding:40}}>
            <Text style={{fontSize:40,marginBottom:12}}>📸</Text>
            <Text style={{fontSize:17,color:'#999',textAlign:'center'}}>Nenhuma foto ainda.{'\n'}Seja o primeiro a compartilhar!</Text>
          </Card>
        )}

        {photos.map(p => (
          <Card key={p.id} style={{marginTop:14,padding:0,overflow:'hidden'}}>
            <Image source={{uri:p.uri}} style={{width:'100%',height:220}} resizeMode="cover" />
            <View style={{padding:16}}>
              <View style={{flexDirection:'row',alignItems:'center',gap:10,marginBottom:8}}>
                {p.userAvatar ? <Image source={{uri:p.userAvatar}} style={{width:32,height:32,borderRadius:16}} /> : <View style={{width:32,height:32,borderRadius:16,backgroundColor:'#ddd',alignItems:'center',justifyContent:'center'}}><Text>👤</Text></View>}
                <Text style={{fontSize:15,fontWeight:'700',color:'#1a1a2e'}}>{p.userName}</Text>
              </View>
              {editId === p.id ? (
                <View>
                  <TextInput style={s.editInput} value={caption} onChangeText={setCaption} placeholder="Legenda da foto" multiline />
                  <View style={{flexDirection:'row',gap:10,marginTop:10}}>
                    <TouchableOpacity style={[s.smallBtn,{backgroundColor:'#1e8449'}]} onPress={handleEdit}><Text style={s.smallBtnTxt}>Salvar</Text></TouchableOpacity>
                    <TouchableOpacity style={[s.smallBtn,{backgroundColor:'#888'}]} onPress={() => setEditId(null)}><Text style={s.smallBtnTxt}>Cancelar</Text></TouchableOpacity>
                  </View>
                </View>
              ) : (
                <Text style={{fontSize:16,color:'#444',lineHeight:24}}>{p.caption || 'Sem legenda'}</Text>
              )}
              {canEdit(p) && editId !== p.id && (
                <View style={{flexDirection:'row',gap:10,marginTop:12}}>
                  <TouchableOpacity onPress={() => startEdit(p)} style={[s.smallBtn,{backgroundColor:'#2471a3'}]}><Text style={s.smallBtnTxt}>✏️ Editar</Text></TouchableOpacity>
                  <TouchableOpacity onPress={() => handleDelete(p.id)} style={[s.smallBtn,{backgroundColor:'#cb4335'}]}><Text style={s.smallBtnTxt}>🗑️ Apagar</Text></TouchableOpacity>
                </View>
              )}
            </View>
          </Card>
        ))}
      </ScrollView>

      <Modal visible={showPost} animationType="slide" transparent>
        <View style={s.modal}>
          <View style={s.modalContent}>
            <Text style={{fontSize:22,fontWeight:'800',color:'#1a1a2e',marginBottom:16}}>Nova Foto</Text>
            {imgUri && <Image source={{uri:imgUri}} style={{width:'100%',height:200,borderRadius:14,marginBottom:16}} resizeMode="cover" />}
            <TextInput style={s.modalInput} value={caption} onChangeText={setCaption} placeholder="Escreva uma legenda..." multiline />
            <BigBtn label="Publicar" onPress={handlePost} color="#1e8449" />
            <TouchableOpacity onPress={() => {setShowPost(false);setImgUri(null);setCaption('');}} style={{alignItems:'center',padding:16}}>
              <Text style={{color:'#888',fontSize:16,fontWeight:'600'}}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}
const s = StyleSheet.create({
  c:{flex:1,backgroundColor:'#f4f5f7'}, p:{padding:16,paddingBottom:100},
  editInput:{backgroundColor:'#f0f0f0',borderRadius:12,padding:14,fontSize:16,color:'#333',minHeight:60,textAlignVertical:'top'},
  smallBtn:{paddingHorizontal:16,paddingVertical:10,borderRadius:12},
  smallBtnTxt:{color:'#fff',fontSize:14,fontWeight:'700'},
  modal:{flex:1,backgroundColor:'rgba(0,0,0,0.6)',justifyContent:'flex-end'},
  modalContent:{backgroundColor:'#fff',borderTopLeftRadius:24,borderTopRightRadius:24,padding:24,maxHeight:'85%'},
  modalInput:{backgroundColor:'#f0f0f0',borderRadius:14,padding:16,fontSize:17,color:'#333',minHeight:80,textAlignVertical:'top',marginBottom:8},
});
