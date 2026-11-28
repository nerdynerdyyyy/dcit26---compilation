import 'react-native-gesture-handler';
import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Button,
  StyleSheet,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const Stack = createStackNavigator();

// Sample products and ratings for this activity.
const products = [
  {
    key: '1',
    title: 'Xbox',
    description:
      'A gaming console for playing video games and enjoying entertainment.',
    rating: 5,
  },
  {
    key: '2',
    title: 'PS5',
    description:
      'A gaming console with a variety of games and an immersive controller experience.',
    rating: 4.9,
  },
  {
    key: '3',
    title: 'Nintendo Switch',
    description:
      'A gaming console that can be used in handheld mode or connected to a television.',
    rating: 4.8,
  },
];

// Displays the products using FlatList.
function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.key}
        renderItem={({ item }) => (
          <TouchableOpacity
            accessibilityRole="button"
            style={styles.productItem}
            onPress={() => {
              navigation.navigate('Product', {
                productKey: item.key,
              });
            }}
          >
            <Text style={styles.productName}>
              {item.title}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

// Displays the selected product's information.
function ProductScreen({ route, navigation }) {
  const product = products.find(
    (item) => item.key === route.params.productKey
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{product.title}</Text>

      <Text style={styles.label}>Description:</Text>
      <Text style={styles.value}>{product.description}</Text>

      <Text style={styles.label}>Rating:</Text>
      <Text style={styles.value}>{product.rating}/5</Text>

      <Text style={styles.label}>Key:</Text>
      <Text style={styles.value}>{product.key}</Text>

      <Button
        title="GO BACK HOME"
        color="#2196F3"
        onPress={() => navigation.goBack()}
      />
    </View>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <NavigationContainer>
          <Stack.Navigator
            screenOptions={{
              headerTitleAlign: 'left',
              headerTintColor: '#222222',
            }}
          >
            <Stack.Screen
              name="Home"
              component={HomeScreen}
            />

            <Stack.Screen
              name="Product"
              component={ProductScreen}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F2F2F2',
  },
  productItem: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#AAAAAA',
    padding: 14,
    marginBottom: 10,
  },
  productName: {
    fontSize: 16,
    color: '#222222',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 4,
  },
  value: {
    fontSize: 16,
    lineHeight: 24,
    color: '#444444',
    marginBottom: 18,
  },
});