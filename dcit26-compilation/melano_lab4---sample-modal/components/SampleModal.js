import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  Button,
  Modal,
  StyleSheet,
} from 'react-native';

const longText = (
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. ' +
  'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ' +
  'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris ' +
  'nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor ' +
  'in reprehenderit in voluptate velit esse cillum dolore eu fugiat ' +
  'nulla pariatur. Excepteur sint occaecat cupidatat non proident, ' +
  'sunt in culpa qui officia deserunt mollit anim id est laborum.\n\n'
).repeat(10);

export default function SampleModal({ visible, onClose }) {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="fullScreen"
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        <Image
          source={{
            uri: 'https://reactnative.dev/img/tiny_logo.png',
          }}
          style={styles.image}
          resizeMode="contain"
          accessibilityLabel="React Native logo"
        />

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={true}
        >
          <Text style={styles.text}>{longText}</Text>
        </ScrollView>

        <View style={styles.closeButton}>
          <Button
            title="CLOSE"
            color="#F44336"
            onPress={onClose}
          />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  image: {
    width: 100,
    height: 100,
    alignSelf: 'center',
    backgroundColor: '#20232A',
    borderRadius: 12,
    marginBottom: 16,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 12,
  },
  text: {
    fontSize: 14,
    lineHeight: 21,
    color: '#222222',
    textAlign: 'justify',
  },
  closeButton: {
    width: 100,
    alignSelf: 'center',
    marginTop: 16,
  },
});