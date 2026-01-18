import { StyleSheet, View } from 'react-native';

import { GestureHandlerRootView, Pressable } from 'react-native-gesture-handler';

export default function HomeScreen() {
  return (
    <GestureHandlerRootView>
      <View
        style={[
          StyleSheet.absoluteFill,
          {
            backgroundColor: 'blue',
            alignItems: 'center',
            justifyContent: 'center',
          },
        ]}
      >
        <Pressable
          onPress={() => {
            console.log('pressed red');
          }}
          style={{
            backgroundColor: 'red',
            position: 'absolute',
            top: 0,
            left: 0,
            bottom: 0,
            right: 0,
          }}
        />

        <Pressable
          onPress={() => {
            console.log('pressed green - auto (default)');
          }}
          style={{
            backgroundColor: 'rgba(0, 255, 0, 0.7)',
            position: 'absolute',
            width: 100,
            height: 100,
            top: 50,
            left: 50,
          }}
          pointerEvents="auto"
        />

        <Pressable
          onPress={() => {
            console.log('pressed yellow - box-none');
          }}
          style={{
            backgroundColor: 'rgba(255, 255, 0, 0.7)',
            position: 'absolute',
            width: 100,
            height: 100,
            top: 50,
            right: 50,
          }}
          pointerEvents="box-none"
        />

        <Pressable
          onPress={() => {
            console.log('pressed cyan parent - box-none with child');
          }}
          style={{
            backgroundColor: 'rgba(0, 255, 255, 0.5)',
            position: 'absolute',
            width: 120,
            height: 120,
            top: '50%',
            left: '50%',
            marginTop: -60,
            marginLeft: -60,
            alignItems: 'center',
            justifyContent: 'center',
          }}
          pointerEvents="box-none"
        >
          <Pressable
            onPress={() => {
              console.log('pressed cyan child inside box-none parent');
            }}
            style={{
              backgroundColor: 'rgba(0, 200, 200, 0.9)',
              width: 60,
              height: 60,
              borderRadius: 8,
            }}
          />
        </Pressable>

        <Pressable
          onPress={() => {
            console.log('pressed purple - box-only');
          }}
          style={{
            backgroundColor: 'rgba(255, 0, 255, 0.7)',
            position: 'absolute',
            width: 100,
            height: 100,
            bottom: 50,
            left: 50,
          }}
          pointerEvents="box-only"
        />

        <Pressable
          onPress={() => {
            console.log('pressed orange - none');
          }}
          style={{
            backgroundColor: 'rgba(255, 165, 0, 0.7)',
            position: 'absolute',
            width: 100,
            height: 100,
            bottom: 50,
            right: 50,
          }}
          pointerEvents="none"
        />
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
