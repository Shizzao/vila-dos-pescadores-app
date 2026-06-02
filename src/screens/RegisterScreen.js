import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet, Alert, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { COLORS } from '../theme';
import { useApp } from '../contexts/AppContext';

export default function RegisterScreen({ navigation }) {
  const { register } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [avatar, setAvatar] = useState(null);
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });
    if (!result.canceled) setAvatar(result.assets[0].uri);
  };

  const handleRegister = async () => {
    if (!name.trim() || !email.trim() || !password.trim()) {
      Alert.alert('Atenção', 'Preencha todos os campos.');
      return;
    }
    if (password !== confirmPass) {
      Alert.alert('Atenção', 'As senhas não coincidem.');
      return;
    }
    if (password.length < 4) {
      Alert.alert('Atenção', 'A senha deve ter pelo menos 4 caracteres.');
      return;
    }
    setLoading(true);
    const result = await register(name.trim(), email.trim().toLowerCase(), password, avatar);
    setLoading(false);
    if (!result.ok) Alert.alert('Erro', result.msg);
  };

  return (
    <KeyboardAvoidingView style={s.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView contentContainerStyle={s.scroll} keyboardShouldPersistTaps="handled">
        <Text style={s.title}>Criar Conta</Text>
        <Text style={s.subtitle}>Junte-se à comunidade da Vila</Text>

        <TouchableOpacity style={s.avatarBtn} onPress={pickImage}>
          {avatar ? (
            <Image source={{ uri: avatar }} style={s.avatarImg} />
          ) : (
            <View style={s.avatarPlaceholder}>
              <Text style={s.avatarIcon}>📷</Text>
              <Text style={s.avatarText}>Adicionar foto</Text>
            </View>
          )}
        </TouchableOpacity>

        <View style={s.form}>
          <Text style={s.label}>Nome completo</Text>
          <TextInput style={s.input} value={name} onChangeText={setName} placeholder="Seu nome" placeholderTextColor="#aaa" />

          <Text style={s.label}>Email</Text>
          <TextInput style={s.input} value={email} onChangeText={setEmail} placeholder="seuemail@exemplo.com" placeholderTextColor="#aaa" keyboardType="email-address" autoCapitalize="none" />

          <Text style={s.label}>Senha</Text>
          <View style={s.passRow}>
            <TextInput style={[s.input, { flex: 1, marginBottom: 0 }]} value={password} onChangeText={setPassword} placeholder="Crie uma senha" placeholderTextColor="#aaa" secureTextEntry={!showPass} />
            <TouchableOpacity style={s.eyeBtn} onPress={() => setShowPass(!showPass)}>
              <Text style={{ fontSize: 22 }}>{showPass ? '🙈' : '👁️'}</Text>
            </TouchableOpacity>
          </View>

          <Text style={[s.label, { marginTop: 16 }]}>Confirmar senha</Text>
          <View style={s.passRow}>
            <TextInput style={[s.input, { flex: 1, marginBottom: 0 }]} value={confirmPass} onChangeText={setConfirmPass} placeholder="Repita a senha" placeholderTextColor="#aaa" secureTextEntry={!showConfirm} />
            <TouchableOpacity style={s.eyeBtn} onPress={() => setShowConfirm(!showConfirm)}>
              <Text style={{ fontSize: 22 }}>{showConfirm ? '🙈' : '👁️'}</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={[s.btn, loading && { opacity: 0.6 }]} onPress={handleRegister} disabled={loading}>
            <Text style={s.btnText}>{loading ? 'Criando...' : 'Criar Conta'}</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.goBack()} style={s.backBtn}>
            <Text style={s.backText}>← Voltar para login</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.primaryDark },
  scroll: { flexGrow: 1, alignItems: 'center', padding: 24, paddingTop: 60 },
  title: { fontSize: 28, fontWeight: '700', color: '#fff' },
  subtitle: { fontSize: 14, color: 'rgba(255,255,255,0.5)', marginBottom: 24 },
  avatarBtn: { marginBottom: 24 },
  avatarImg: { width: 100, height: 100, borderRadius: 50, borderWidth: 3, borderColor: COLORS.accentLight },
  avatarPlaceholder: { width: 100, height: 100, borderRadius: 50, backgroundColor: 'rgba(255,255,255,0.1)', borderWidth: 2, borderColor: 'rgba(255,255,255,0.2)', borderStyle: 'dashed', alignItems: 'center', justifyContent: 'center' },
  avatarIcon: { fontSize: 28 },
  avatarText: { fontSize: 10, color: 'rgba(255,255,255,0.5)', marginTop: 4 },
  form: { width: '100%', maxWidth: 400 },
  label: { fontSize: 15, fontWeight: '700', color: 'rgba(255,255,255,0.8)', marginBottom: 6 },
  input: { backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 14, padding: 16, fontSize: 17, color: '#fff', borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.15)', marginBottom: 16 },
  passRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  eyeBtn: { position: 'absolute', right: 14, padding: 8 },
  btn: { backgroundColor: COLORS.accent, borderRadius: 16, padding: 18, alignItems: 'center', marginTop: 24, marginBottom: 16 },
  btnText: { color: '#fff', fontSize: 18, fontWeight: '800' },
  backBtn: { alignItems: 'center', padding: 12 },
  backText: { color: 'rgba(255,255,255,0.6)', fontSize: 15 },
});
