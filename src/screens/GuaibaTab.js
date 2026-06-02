import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useApp } from '../contexts/AppContext';
import { Card, STitle } from '../components/shared';

export default function GuaibaTab() {
  const { guaiba: g } = useApp();
  const pct = Math.min((g.level/g.flood)*100,100);
  const ok = g.level < g.alertLvl;
  return (
    <ScrollView style={s.c} contentContainerStyle={s.p}>
      <STitle>Monitor do Guaíba</STitle>
      <View style={{backgroundColor:'#0d1b2a',borderRadius:22,padding:24,marginBottom:14}}>
        <Text style={{fontSize:15,color:'rgba(255,255,255,0.55)'}}>Nível do rio agora</Text>
        <View style={{flexDirection:'row',alignItems:'baseline',gap:8,marginVertical:6}}>
          <Text style={{fontSize:52,fontWeight:'900',color:'#fff'}}>{g.level.toFixed(2)}</Text>
          <Text style={{fontSize:20,color:'rgba(255,255,255,0.55)'}}>metros</Text>
        </View>
        <View style={{flexDirection:'row',alignItems:'center',gap:8,backgroundColor:ok?'rgba(39,174,96,0.25)':'rgba(243,156,18,0.25)',paddingHorizontal:16,paddingVertical:8,borderRadius:24,alignSelf:'flex-start'}}>
          <View style={{width:12,height:12,borderRadius:6,backgroundColor:ok?'#27ae60':'#f39c12'}} />
          <Text style={{fontSize:15,fontWeight:'700',color:'#fff'}}>{g.trend==='estável'?'Nível estável':g.trend==='subindo'?'Subindo ↑':'Descendo ↓'}</Text>
        </View>
        <View style={{marginTop:22,height:18,borderRadius:9,backgroundColor:'rgba(255,255,255,0.12)'}}>
          <View style={{height:18,borderRadius:9,width:pct+'%',backgroundColor:ok?'#27ae60':'#f39c12'}} />
        </View>
        <View style={{flexDirection:'row',justifyContent:'space-between',marginTop:10}}>
          <Text style={{fontSize:12,color:'rgba(255,255,255,0.45)'}}>Normal: {g.normal}m</Text>
          <Text style={{fontSize:12,color:'rgba(255,255,255,0.45)'}}>Alerta: {g.alertLvl}m</Text>
          <Text style={{fontSize:12,color:'rgba(255,255,255,0.45)'}}>Inundação: {g.flood}m</Text>
        </View>
        <Text style={{marginTop:10,fontSize:12,color:'rgba(255,255,255,0.35)'}}>Atualizado às {g.updated}</Text>
      </View>

      <View style={{flexDirection:'row',flexWrap:'wrap',gap:12,marginBottom:14}}>
        {[{lb:'Vento',val:g.wind.speed+' km/h',sub:'Rajadas: '+g.wind.gusts+' km/h',ico:'💨'},
          {lb:'Direção',val:g.wind.dir,sub:'Do vento',ico:'🧭'},
          {lb:'Água',val:g.waterTemp+'°C',sub:'Temperatura',ico:'🌡️'},
          {lb:'Céu',val:g.sky,sub:'Agora',ico:'⛅'}
        ].map((c,i) => (
          <Card key={i} style={{width:'47%',padding:16}}>
            <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}>
              <Text style={{fontSize:14,color:'#888',fontWeight:'700'}}>{c.lb}</Text>
              <Text style={{fontSize:24}}>{c.ico}</Text>
            </View>
            <Text style={{marginTop:8,fontSize:20,fontWeight:'900',color:'#1a1a2e'}}>{c.val}</Text>
            <Text style={{fontSize:13,color:'#999'}}>{c.sub}</Text>
          </Card>
        ))}
      </View>

      <Card style={{marginBottom:14}}>
        <Text style={{fontSize:18,fontWeight:'800',color:'#1a1a2e',marginBottom:16}}>Previsão — 7 Dias</Text>
        <View style={{flexDirection:'row',justifyContent:'space-between'}}>
          {g.forecast.map((f,i) => (
            <View key={i} style={{alignItems:'center',gap:6}}>
              <Text style={{fontSize:13,fontWeight:'700',color:'#888'}}>{f.day}</Text>
              <Text style={{fontSize:22}}>{f.rain?'🌧️':'☀️'}</Text>
              <Text style={{fontSize:16,fontWeight:'900',color:f.level>1.3?'#d35400':'#1a1a2e'}}>{f.level.toFixed(2)}</Text>
            </View>
          ))}
        </View>
      </Card>

      {g.wind.gusts>=40 && (
        <Card style={{backgroundColor:'#fff8e1',borderLeftWidth:6,borderLeftColor:'#d4ac0d'}}>
          <Text style={{fontSize:17,fontWeight:'700',color:'#7f6003',lineHeight:26}}>⚠️ Atenção Pescadores: rajadas de {g.wind.gusts} km/h. Não é seguro sair com embarcações pequenas.</Text>
        </Card>
      )}
    </ScrollView>
  );
}
const s = StyleSheet.create({ c:{flex:1,backgroundColor:'#f4f5f7'}, p:{padding:16,paddingBottom:100} });
