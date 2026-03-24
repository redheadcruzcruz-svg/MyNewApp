import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import {useAuth} from '../context/AuthContext';


const HomeScreen = () => {
  const { user, signOut } = useAuth();
  const [loading, setLoading] = useState(false);

    const handleLogout = async () => {
        setLoading(true);
        await signOut();
        setLoading(false);
    };
return (
    <View>
        <Text style={styles.container}>Welcome</Text>
        <View style={styles.card}>
                <Text style={styles.label}>User ID:</Text>
                <Text style={styles.value}>{user?.id}</Text>
                {console.log(user)}
                <Text style={styles.label}>Email: </Text>
                <Text style={styles.value}>{user?.email}</Text>
                <Text style={styles.label}>Email Verified: </Text>
                <Text style={styles.value}>{user?.email_confirmed_at}</Text>

    </View>
    <TouchableOpacity style={styles.logoutButton} 
    onPress={handleLogout} 
    disabled={loading}
    >
        {loading ? (<ActivityIndicator color="#fff" />):
        (<Text style={styles.logoutText}>Logout</Text>)
        }
        </TouchableOpacity>
        </View>
    );
}
 export default HomeScreen;


const styles = StyleSheet.create({
container: {
flex: 1,
padding: 20,
justifyContent: 'center',
},
title: {
fontSize: 24,
fontWeight: 'bold',
marginBottom: 20,
textAlign: 'center',
},
card: {
backgroundColor: '#f5f5f5',
padding: 20,
borderRadius: 10,
marginBottom: 30,
},
label: {
fontWeight: 'bold',

marginTop: 10,
},
value: {
marginBottom: 5,
},
logoutButton: {
backgroundColor: '#E53935',
padding: 15,
borderRadius: 8,
alignItems: 'center',
},
logoutText: {
color: '#fff',
fontWeight: 'bold',
},
});