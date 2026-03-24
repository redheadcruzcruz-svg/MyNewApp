import React from 'react';
import { Controller } from 'react-hook-form';
import { TextInput, Text, View, StyleSheet } from 'react-native';
const FormInput = ({
control,
name,
rules,
placeholder,
secureTextEntry = false,
keyboardType = 'default',
}) => {
return (
<Controller
control={control}
name={name}
rules={rules}
render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
	<View style={styles.container}>
<TextInput
placeholder={placeholder}
secureTextEntry={secureTextEntry}
keyboardType={keyboardType}
onBlur={onBlur}
onChangeText={onChange}
value={value}
style={[
styles.input,
error && styles.errorInput,
]}
autoCapitalize="none"
/>
{error && <Text style={styles.error}>{error.message}</Text>}
	</View>
)}
/>
);
};
export default FormInput;
const styles = StyleSheet.create({
container: { marginBottom: 15, width: '100%', maxWidth: 400 },
input: {
borderWidth: 1,
padding: 12,
borderRadius: 6,
borderColor: '#ccc',
fontSize: 16,
},
errorInput: {
borderColor: 'red',
},
error: {
color: 'red',
marginTop: 5,
fontSize: 12,
},
});