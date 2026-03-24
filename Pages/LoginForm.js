import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator} from 'react-native';
import { supabase } from '../utils/supabaseClient';


const LoginForm = () => {
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [error, setError] = useState('');
const [loading, setLoading] = useState(false);
const validateEmail = (email) => {
const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
return regex.test(email);
};
const handleLogin = async () => {
setError('');
if (!validateEmail(email)) {
setError('Please enter a valid email.');
return;
}
if (password.length < 6) {
setError('Password must be at least 6 characters.');
return;
}
setLoading(true);
const { data, error } = await supabase.auth.signInWithPassword({
email,
password
});
setLoading(false);
if (error) {
setError(error.message);
} else {
console.log('User logged in:', data.user);
}
};
return (
<View style={styles.container}>
<Text style={styles.title}>Login</Text>
<TextInput
placeholder="Email"
value={email}
onChangeText={setEmail}
keyboardType="email-address"
autoCapitalize="none"
style={styles.input}
/>
<TextInput
placeholder="Password"
value={password}
onChangeText={setPassword}
secureTextEntry
style={styles.input}
/>
{error ? <Text style={styles.error}>{error}</Text> : null}
<TouchableOpacity style={styles.button} onPress={handleLogin}>
{loading ? (
<ActivityIndicator color="#fff" />
) : (
<Text style={styles.buttonText}>Login</Text>
)}
</TouchableOpacity>
</View>
);
};
export default LoginForm;
const styles = StyleSheet.create({
container: {
padding: 20,
},
title: {
fontSize: 22,
marginBottom: 20,
},
input: {
borderWidth: 1,
padding: 12,
marginBottom: 10,
borderRadius: 6,
},
error: {
color: 'red',
marginBottom: 10,
},
button: {
backgroundColor: '#4A90E2',
padding: 15,
borderRadius: 6,
alignItems: 'center',
},
buttonText: {
color: '#fff',
fontWeight: 'bold',
},
});