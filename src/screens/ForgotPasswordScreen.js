import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { COLORS } from '../theme';
import { useApp } from '../contexts/AppContext';

export default function ForgotPasswordScreen({ navigation }) {
  const { resetPassword } = useApp();
  const [email, setEmail] = useState('');

  const handle = async () => {
    if (!email.trim()) { Alert.alert('Atenção', 'Digite seu email.'); return; }
    const r = await resetPassword(email.trim().toLowerCase());
    Alert.alert(r.ok ? 'Sucesso' : 'Erro', r.msg, [{ text: 'OK', onPress: () => r.ok && navigation.goBack() }]);
  };

  return (
    <KeyboardAvoidingView style={s.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View style={s.inner}>
        <Text style={s.icon}>🔑</Text>
        <Text style={s.title}>Esqueceu a Senha?</Text>
        <Text style={s.subtitle}>Digite seu email e enviaremos as instruções para redefinir sua senha.</Text>
        <Text style={s.label}>Email</Text>
        <TextInput style={s.input} value={email} onChangeText={setEmail} placeholder="seuemail@exemplo.com" placeholderTextColor="#aaa" keyboardType="email-address" autoCapitalize="none" />
        <TouchableOpacity style={s.btn} onPress={handle}>
          <Text style={s.btnText}>Recuperar Senha</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.backBtn}>
          <Text style={s.backText}>← Voltar para login</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.primaryDark, justifyContent: 'center' },
  inner: { padding: 24 },
  icon: { fontSize: 48, textAlign: 'center', marginBottom: 16 },
  title: { fontSize: 26, fontWeight: '700', color: '#fff', textAlign: 'center' },
  subtitle: { fontSize: 15, color: 'rgba(255,255,255,0.5)', textAlign: 'center', marginBottom: 32, lineHeight: 22 },
  label: { fontSize: 15, fontWeight: '700', color: 'rgba(255,255,255,0.8)', marginBottom: 6 },
  input: { backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 14, padding: 16, fontSize: 17, color: '#fff', borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.15)', marginBottom: 24 },
  btn: { backgroundColor: COLORS.primary, borderRadius: 16, padding: 18, alignItems: 'center', marginBottom: 16 },
  btnText: { color: '#fff', fontSize: 18, fontWeight: '800' },
  backBtn: { alignItems: 'center', padding: 12 },
  backText: { color: 'rgba(255,255,255,0.6)', fontSize: 15 },
});
