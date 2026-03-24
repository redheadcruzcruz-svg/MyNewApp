import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useForm } from 'react-hook-form';
import { useNavigation } from '@react-navigation/native';
import FormInput from '../Components/FormInput';
import { useAuth } from '../context/AuthContext';

const LoginScreen = () => {
  const { signIn } = useAuth();
  const { control, handleSubmit } = useForm();
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const onSubmit = async (data) => {
    setLoading(true);
    setServerError('');
    const { error } = await signIn(data.email, data.password);
    if (error) {
      setServerError(error.message);
    }
    setLoading(false);
  };
  const register = () => { navigation.navigate('Register'); }
  return (
    <View style={{ flex: 1, padding: 20, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f5f5' }}>
      <View style={{ width: '100%', maxWidth: 400, backgroundColor: '#fff', padding: 30, borderRadius: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.15, shadowRadius: 8, elevation: 5 }}>
        <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 30, textAlign: 'center', color: '#333' }}>Login</Text>
        <FormInput
        control={control}
        name="email"
        placeholder="Email"
        keyboardType="email-address"
        rules={{
          required: 'Email required',
          pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: 'Invalid email',
          },
        }}
      />
      <FormInput
        control={control}
        name="password"
        placeholder="Password"
        secureTextEntry
        rules={{
          required: 'Password required',
          minLength: {
            value: 6,
            message: 'Minimum 6 characters',
          },
        }}
      />
      {serverError ? (
        <Text style={{ color: 'red', marginBottom: 10, textAlign: 'center' }}>{serverError}</Text>
      ) : null}
      <TouchableOpacity onPress={handleSubmit(onSubmit)} style={{ backgroundColor: '#2196F3', padding: 12, borderRadius: 6, alignItems: 'center', marginTop: 10, width: '100%' }}>
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={{ color: '#fff', fontSize: 16, fontWeight: 'bold' }}>Login</Text>
        )}
      </TouchableOpacity>
      <TouchableOpacity style={{ marginTop: 10, alignItems: 'center' }} onPress={register}>
        <Text style={{ color: 'red' }}>Don't have an account? Register Now</Text>
      </TouchableOpacity>
      </View>
    </View>
  );
};
export default LoginScreen;