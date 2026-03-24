import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function CartItem({ product }) {
  const [quantity, setQuantity] = useState(1);

  const incrementQuantity = () => {
    setQuantity(prev => prev + 1);
  };

  const decrementQuantity = () => {
    setQuantity(prev => (prev > 1 ? prev - 1 : prev));
  };

  const totalPrice = product.price * quantity;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Product: {product.name}</Text>
      <Text>Price: ${product.price}</Text>
      <Text style={styles.quantity}>Quantity: {quantity}</Text>
      <Text style={styles.quantity}>Total Price: ${totalPrice}</Text>

      <View style={styles.buttons}>
        <Button title="+" onPress={incrementQuantity} />
        <Button title="-" onPress={decrementQuantity} disabled={quantity === 1} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  quantity: {
    marginVertical: 10,
    fontSize: 16,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 120,
  },
});
