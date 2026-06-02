import React, { useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, TextInput, Alert, Modal, StyleSheet, Linking } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useApp } from '../contexts/AppContext';
import { Card, Badge, STitle, SSub, BigBtn, catColor } from '../components/shared';

const CATS = ['Pescado','Equipamento','Serviço'];

export default function MarketTab() {
  const { products, addProduct, editProduct, deleteProduct, canEdit } = useApp();
  const [showPost, setShowPost] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ title:'', description:'', price:'', category:'Pescado', image:null });

  const pickImage = async () => {
    const r = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, quality: 0.7 });
    if (!r.canceled) setForm({...form, image: r.assets[0].uri});
  };

  const resetForm = () => { setForm({title:'',description:'',price:'',category:'Pescado',image:null}); setShowPost(false); setEditId(null); };

  const handlePost = async () => {
    if (!form.title.trim()||!form.price.trim()) { Alert.alert('Atenção','Preencha título e preço.'); return; }
    await addProduct(form.title, form.description, form.price, form.category, form.image);
    resetForm();
  };

  const handleEdit = async () => {
    await editProduct(editId, form);
    resetForm();
  };

  const handleDelete = (id) => {
    Alert.alert('Apagar anúncio?','Essa ação não pode ser desfeita.',[
      {text:'Cancelar'},
      {text:'Apagar',style:'destructive',onPress:async()=>{
        const ok=await deleteProduct(id);
        if(!ok)Alert.alert('Erro','Sem permissão.');
      }},
    ]);
  };

  const startEdit = (p) => {
    setEditId(p.id);
    setForm({title:p.title,description:p.description||'',price:p.price,category:p.category,image:p.image});
    setShowPost(true);
  };

  return (
    <View style={s.c}>
      <ScrollView contentContainerStyle={s.p}>
        <STitle>Trocas e Vendas</STitle>
        <SSub>Anúncios da comunidade</SSub>
        <BigBtn label="+  Publicar Anúncio" onPress={()=>setShowPost(true)} />

        {products.length===0&&(
          <Card style={{marginTop:20,alignItems:'center',padding:40}}>
            <Text style={{fontSize:40,marginBottom:12}}>🐟</Text>
            <Text style={{fontSize:17,color:'#999',textAlign:'center'}}>Nenhum anúncio ainda.{'\n'}Publique o primeiro!</Text>
          </Card>
        )}

        {products.map(p=>(
          <Card key={p.id} style={{marginTop:14}}>
            {p.image&&<Image source={{uri:p.image}} style={{width:'100%',height:160,borderRadius:14,marginBottom:12}} resizeMode="cover"/>}
            <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'flex-start',gap:12}}>
              <View style={{flex:1}}>
                <Badge text={p.category} color={catColor(p.category)} />
                <Text style={{marginTop:10,fontSize:18,fontWeight:'800',color:'#1a1a2e'}}>{p.title}</Text>
                {p.description?<Text style={{marginTop:6,fontSize:15,color:'#666',lineHeight:22}}>{p.description}</Text>:null}
              </View>
              <View style={{backgroundColor:'#e8f8f0',paddingHorizontal:16,paddingVertical:10,borderRadius:14}}>
                <Text style={{fontSize:18,fontWeight:'900',color:'#1e8449'}}>{p.price}</Text>
              </View>
            </View>
            <View style={{marginTop:14,padding:14,borderRadius:14,backgroundColor:'#f8f9fa',flexDirection:'row',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:10}}>
              <Text style={{fontSize:16,color:'#555',fontWeight:'600'}}>👤  {p.userName}</Text>
              <TouchableOpacity onPress={()=>Linking.openURL('tel:'+p.userPhone.replace(/[^\d+]/g,''))} style={{backgroundColor:'#d4e6f1',paddingHorizontal:18,paddingVertical:10,borderRadius:12}}>
                <Text style={{fontSize:16,fontWeight:'800',color:'#1a5276'}}>📞  Ligar</Text>
              </TouchableOpacity>
            </View>
            {canEdit(p)&&(
              <View style={{flexDirection:'row',gap:10,marginTop:12}}>
                <TouchableOpacity onPress={()=>startEdit(p)} style={[s.sm,{backgroundColor:'#2471a3'}]}><Text style={s.smTxt}>✏️ Editar</Text></TouchableOpacity>
                <TouchableOpacity onPress={()=>handleDelete(p.id)} style={[s.sm,{backgroundColor:'#cb4335'}]}><Text style={s.smTxt}>🗑️ Apagar</Text></TouchableOpacity>
              </View>
            )}
          </Card>
        ))}
      </ScrollView>

      <Modal visible={showPost} animationType="slide" transparent>
        <View style={s.modal}>
          <View style={s.mc}>
            <Text style={{fontSize:22,fontWeight:'800',color:'#1a1a2e',marginBottom:16}}>{editId?'Editar Anúncio':'Novo Anúncio'}</Text>
            <TouchableOpacity onPress={pickImage} style={{backgroundColor:'#f0f0f0',borderRadius:14,height:120,alignItems:'center',justifyContent:'center',marginBottom:16,overflow:'hidden'}}>
              {form.image?<Image source={{uri:form.image}} style={{width:'100%',height:120}} resizeMode="cover"/>:<Text style={{fontSize:16,color:'#999'}}>📷  Adicionar foto</Text>}
            </TouchableOpacity>
            <TextInput style={s.mi} value={form.title} onChangeText={t=>setForm({...form,title:t})} placeholder="Título (ex: Jundiá fresco)" />
            <TextInput style={[s.mi,{minHeight:70,textAlignVertical:'top'}]} value={form.description} onChangeText={t=>setForm({...form,description:t})} placeholder="Descrição (opcional)" multiline />
            <TextInput style={s.mi} value={form.price} onChangeText={t=>setForm({...form,price:t})} placeholder="Preço (ex: R$ 25/kg)" />
            <Text style={{fontSize:15,fontWeight:'700',color:'#555',marginBottom:8}}>Categoria:</Text>
            <View style={{flexDirection:'row',gap:8,marginBottom:16,flexWrap:'wrap'}}>
              {CATS.map(c=>(
                <TouchableOpacity key={c} onPress={()=>setForm({...form,category:c})} style={{paddingHorizontal:16,paddingVertical:10,borderRadius:20,backgroundColor:form.category===c?'#1a5276':'#f0f0f0'}}>
                  <Text style={{fontSize:14,fontWeight:'700',color:form.category===c?'#fff':'#555'}}>{c}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <BigBtn label={editId?'Salvar Alterações':'Publicar'} onPress={editId?handleEdit:handlePost} color="#1e8449" />
            <TouchableOpacity onPress={resetForm} style={{alignItems:'center',padding:16}}>
              <Text style={{color:'#888',fontSize:16,fontWeight:'600'}}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}
const s = StyleSheet.create({
  c:{flex:1,backgroundColor:'#f4f5f7'},p:{padding:16,paddingBottom:100},
  sm:{paddingHorizontal:16,paddingVertical:10,borderRadius:12},smTxt:{color:'#fff',fontSize:14,fontWeight:'700'},
  modal:{flex:1,backgroundColor:'rgba(0,0,0,0.6)',justifyContent:'flex-end'},
  mc:{backgroundColor:'#fff',borderTopLeftRadius:24,borderTopRightRadius:24,padding:24,maxHeight:'90%'},
  mi:{backgroundColor:'#f0f0f0',borderRadius:14,padding:16,fontSize:17,color:'#333',marginBottom:12},
});
