import { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, TextInput } from 'react-native';

export default function App() {

  const [count, setCount] = useState(0);

  const handleAdd = () => {
    setCount(count + 1);
  }

  const handleSubtract = () => {
    setCount(Math.max(0, count - 1));
  }

  return (
    <View style={styles.container}>

      <TextInput
        style={styles.bigNumber}
        value={String(count)}
        onChangeText={(text) => {
          const num = parseInt(text);
          if (!isNaN(num) && num >= 0) {
            setCount(num);
          } else if (text === '') {
            setCount(0);
          }
        }}
        keyboardType="numeric"
      />

      <TouchableOpacity style={styles.button} onPress={handleAdd}>
        <Text style={styles.buttonText}>+</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.buttonLeft} onPress={handleSubtract}>
        <Text style={styles.buttonText}>-</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  bigNumber: {
    fontSize: 94,
    color: 'white',
    position: 'absolute',
    top: '35%',
    width: '100%',
    textAlign: 'center',
    backgroundColor: 'transparent',
    borderWidth: 0,
  },
  button: {
    position: 'absolute',
    bottom: 175,
    right: 45,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'gray',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonLeft: {
    position: 'absolute',
    bottom: 175,
    left: 45,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'gray',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 30,
    color: 'red',
  },
});