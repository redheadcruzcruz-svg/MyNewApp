import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useForm } from 'react-hook-form';
import FormInput from '../Components/FormInput';
import { useAuth } from '../context/AuthContext';

const RegisterScreen = () => {
    const { signUp } = useAuth();
    const { control, handleSubmit, watch } = useForm();

const [loading, setLoading] = useState(false);
const [serverError, setServerError] = useState('');
const [success,  setsuccess] = useState('');

const password = watch('password', '');

const onSubmit = async (data) => {
setLoading(true);
setServerError('');
setsuccess('');

const { error } = await signUp(data.email, data.password);
if (error)
    setServerError(error.message);
else
    setsuccess('Account created! Please verify your email.');
setLoading(false);
};

return (
    <View style={styles.container}>
            <Text style={styles.title}>Create Account</Text>
            {/*email*/  }
<FormInput
control={control}
name="email"
placeholder="Email"
keyboardType="email-address"
rules={{
    required: 'Email is required',
    pattern: {
        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
        message: 'Invalid email address'
    }
}}
/>
            {/*password*/  }
<FormInput
control={control}
name="password"
placeholder="Password"
secureTextEntry
rules={{
    required: 'Password is required',
    minLength: {
        value: 6,
        message: 'Minimum 6 characters'
    }
}}
/>
            {/*confirm password*/  }
<FormInput
control={control}
name="confirmPassword"
placeholder="Confirm Password"
secureTextEntry
rules={{
    required: 'Please confirm your password',
    validate: (value) => value === password || 'Passwords do not match'
}}
/>
            <TouchableOpacity style={styles.button} onPress={handleSubmit(onSubmit)} disabled={loading}>
                {loading ? (
                    <ActivityIndicator color="#fff" />
                ) : (
                    <Text style={styles.buttonText}>Create Account</Text>
                )}
            </TouchableOpacity>
            {serverError ? <Text style={styles.error}>{serverError}</Text> : null}
            {success ? <Text style={styles.success}>{success}</Text> : null}
        </View>

);

const styles = StyleSheet.create({

 container: {  

  flex: 1,

  padding: 20,

  justifyContent: 'center',

 },

 title: {

  fontSize: 24,

  fontWeight: 'bold',

  marginBottom: 25,

  textAlign: 'center',

 },

 button: {

  backgroundColor: '#4A90E2',

  padding: 15,

  borderRadius: 8,

  alignItems: 'center',

  marginTop: 10,

 },

 buttonText: {

  color: '#fff',

  fontWeight: 'bold',

 },

 error: {

  color: 'red',

  marginBottom: 10,

  textAlign: 'center',

 },

 success: {

  color: 'green',

  marginBottom: 10,

  textAlign: 'center',

 },

});

};
