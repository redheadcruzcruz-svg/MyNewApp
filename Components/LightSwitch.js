import React, { useState } from 'react';
import {View, Text, Button, StyleSheet} from 'react-native';

function LightSwitch() {
    const [isOn, setIsOn] = useState(false);

    return (
        <View style={styles.container}>
            <Text style={styles.text}>The light is {isOn ? 'ON' : 'OFF'}</Text>
            <Button
            title="Toggle Light"
            onPress={() => setIsOn(!isOn)}
            />
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
  },
  text: {
    fontSize: 18,
    marginBottom: 10,
  },
});

export default LightSwitch;