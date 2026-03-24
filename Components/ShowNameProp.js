import { Text, View } from 'react-native';

function ShowNameProp({ name, lastname }) {
    return (
        <View>
            {name && lastname && (
                <Text>El nombre es: {name} {lastname}</Text>
            )}
            {name && !lastname && <Text>El nombre es: {name}</Text>}
            {!name && !lastname && <Text>El nombre es: The user is a guest</Text>}
        </View>
    );
}

export default ShowNameProp;