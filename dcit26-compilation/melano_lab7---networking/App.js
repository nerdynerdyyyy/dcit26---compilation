import 'react-native-gesture-handler';
import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Button,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const Stack = createStackNavigator();

function HomeScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadUser = useCallback(async () => {
    setLoading(true);
    setError('');

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);

    try {
      // A fresh seed requests another randomly generated user.
      const response = await fetch(
        'https://randomuser.me/api/?seed=' + Date.now(),
        { signal: controller.signal }
      );

      if (!response.ok) {
        throw new Error('Request failed');
      }

      const data = await response.json();

      if (data.error || !data.results?.[0]) {
        throw new Error('No user returned');
      }

      setUser(data.results[0]);
    } catch (err) {
      setError(
        err.name === 'AbortError'
          ? 'Request timed out. Tap Random User to try again.'
          : 'Unable to load a user. Check your internet and try again.'
      );
    } finally {
      clearTimeout(timer);
      setLoading(false);
    }
  }, []);

  // Fetch a user when Home first opens.
  useEffect(() => {
    loadUser();
  }, [loadUser]);

  return (
    <View style={styles.home}>
      {loading ? (
        <ActivityIndicator
          size="large"
          color="#2196F3"
          style={styles.loader}
        />
      ) : (
        user && (
          <View style={styles.person}>
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel="Open user profile"
              onPress={() => {
                navigation.navigate('Profile', { user });
              }}
            >
              <Image
                source={{ uri: user.picture.large }}
                style={styles.photo}
                accessibilityLabel="Random user photo"
              />
            </TouchableOpacity>

            <Text style={styles.name}>
              {user.name.first} {user.name.last}
            </Text>

            <Text style={styles.hint}>
              Tap the photo to view the profile
            </Text>
          </View>
        )
      )}

      {!!error && <Text style={styles.error}>{error}</Text>}

      <Button
        title={loading ? 'LOADING...' : 'RANDOM USER'}
        color="#2196F3"
        onPress={loadUser}
        disabled={loading}
      />
    </View>
  );
}

// Reusable card for displaying labeled details.
function Section({ title, rows }) {
  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>{title}</Text>

      {rows.map(([label, value]) => (
        <View key={label} style={styles.detail}>
          <Text style={styles.label}>{label}</Text>
          <Text selectable style={styles.value}>
            {value == null || value === ''
              ? 'Not available'
              : String(value)}
          </Text>
        </View>
      ))}
    </View>
  );
}

function ProfileScreen({ route, navigation }) {
  const { user } = route.params;
  const { location } = user;

  return (
    <ScrollView
      style={styles.page}
      contentContainerStyle={styles.profileContent}
    >
      <View style={styles.person}>
        <Image
          source={{ uri: user.picture.large }}
          style={styles.photo}
          accessibilityLabel="Profile photo"
        />

        <Text style={styles.name}>
          {user.name.title} {user.name.first} {user.name.last}
        </Text>
      </View>

      <Section
        title="About"
        rows={[
          ['Gender', user.gender],
          ['Age', user.dob.age],
          ['Birthday', user.dob.date],
          ['Nationality', user.nat],
        ]}
      />

      <Section
        title="Contact"
        rows={[
          ['Email', user.email],
          ['Phone', user.phone],
          ['Mobile', user.cell],
        ]}
      />

      <Section
        title="Location"
        rows={[
          ['Street', location.street.number + ' ' + location.street.name],
          ['City', location.city],
          ['State', location.state],
          ['Country', location.country],
          ['Postcode', location.postcode],
          ['Latitude', location.coordinates.latitude],
          ['Longitude', location.coordinates.longitude],
          ['Time zone offset', location.timezone.offset],
          ['Time zone', location.timezone.description],
        ]}
      />

      <Section
        title="Registration"
        rows={[
          ['Date registered', user.registered.date],
          ['Years registered', user.registered.age],
        ]}
      />

      <Section
        title="Identification"
        rows={[
          ['ID type', user.id.name],
          ['ID value', user.id.value],
        ]}
      />

      <Section
        title="Generated Account"
        rows={[
          ['UUID', user.login.uuid],
          ['Username', user.login.username],
          ['Password', user.login.password],
          ['Salt', user.login.salt],
          ['MD5', user.login.md5],
          ['SHA-1', user.login.sha1],
          ['SHA-256', user.login.sha256],
        ]}
      />

      <Section
        title="Picture Links"
        rows={[
          ['Large', user.picture.large],
          ['Medium', user.picture.medium],
          ['Thumbnail', user.picture.thumbnail],
        ]}
      />

      <Button
        title="GO BACK HOME"
        color="#2196F3"
        onPress={() => navigation.goBack()}
      />
    </ScrollView>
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
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Profile" component={ProfileScreen} />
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
  home: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  page: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  profileContent: {
    padding: 20,
    paddingBottom: 40,
  },
  person: {
    alignItems: 'center',
    marginBottom: 20,
  },
  photo: {
    width: 140,
    height: 140,
    borderRadius: 12,
    marginBottom: 12,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
    textAlign: 'center',
  },
  hint: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 8,
    textAlign: 'center',
  },
  loader: {
    marginBottom: 20,
  },
  error: {
    color: '#B91C1C',
    textAlign: 'center',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 16,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2563EB',
    marginBottom: 12,
  },
  detail: {
    marginBottom: 10,
  },
  label: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#64748B',
    marginBottom: 3,
  },
  value: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1E293B',
  },
});