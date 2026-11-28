import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Student Profile</Text>

      <View style={styles.section}>
        <Text style={styles.label}>Name:</Text>
        <Text style={styles.content}>Allen David C. Melano</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Age:</Text>
        <Text style={styles.content}>21</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Course/Year/Section:</Text>
        <Text style={styles.content}>
          BSCS 3-3
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>About me:</Text>
        <Text style={styles.content}>
         I am a Computer Science Student at Cavite State University - Indang Campus. 
         Striving hard to have a successful life in the future.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Achievements:</Text>
        <Text style={styles.content}>
          • Pre-School
        </Text>
        <Text style={styles.content}>
          • Elementary
        </Text>
        <Text style={styles.content}>
          • Junior High School
        </Text>
        <Text style={styles.content}>
          • Senior High School
        </Text>
        <Text style={styles.content}>
          • 1st year and 2nd year college
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Skills:</Text>
        <Text style={styles.content}>• Dance</Text>
        <Text style={styles.content}>• Play Instruments</Text>
        <Text style={styles.content}>• Ragebait</Text>
        <Text style={styles.content}>• Sleep for hours</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7FAFA',
    paddingTop: 50,
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#222222',
    marginBottom: 24,
  },
  section: {
    marginBottom: 14,
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 3,
  },
  content: {
    fontSize: 14,
    lineHeight: 20,
    color: '#444444',
  },
});