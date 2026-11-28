import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
} from 'react-native';

export default function App() {
  const [text, setText] = useState('');
  const [items, setItems] = useState([]);

  function addItem() {
    const enteredText = text.trim();

    // Prevent empty items from being added.
    if (enteredText === '') {
      return;
    }

    // Add the entered text to the end of the list.
    setItems((currentItems) => [...currentItems, enteredText]);

    // Clear the text box.
    setText('');
  }

  return (
    <View style={styles.container}>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter Item"
          placeholderTextColor="#888888"
          value={text}
          onChangeText={setText}
          onSubmitEditing={addItem}
          returnKeyType="done"
        />

        <View style={styles.buttonContainer}>
          <Button
            title="ADD"
            onPress={addItem}
            color="#2196F3"
          />
        </View>
      </View>

      <FlatList
        style={styles.list}
        data={items}
        keyExtractor={(item, index) => index.toString()}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <Text style={styles.itemText}>{item}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: 60,
    paddingHorizontal: 24,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  input: {
    flex: 1,
    height: 44,
    borderWidth: 1,
    borderColor: '#BBBBBB',
    borderRadius: 6,
    paddingHorizontal: 12,
    marginRight: 10,
    fontSize: 16,
    color: '#222222',
    backgroundColor: '#FFFFFF',
  },
  buttonContainer: {
    width: 70,
    justifyContent: 'center',
  },
  list: {
    flex: 1,
  },
  listItem: {
    backgroundColor: '#EAF4FC',
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
    borderRadius: 6,
    padding: 14,
    marginBottom: 8,
  },
  itemText: {
    fontSize: 16,
    lineHeight: 22,
    color: '#222222',
  },
});