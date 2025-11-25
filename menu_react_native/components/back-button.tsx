import { faArrowLeft } from '@fortawesome/free-solid-svg-icons/faArrowLeft';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import * as ExpoRouter from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function BackButton(){
    
    return (
      <View style={styles.backButton}>
        <Pressable
          onPress={() => (ExpoRouter as any).router.back()}
          accessibilityRole="button"
          accessibilityLabel="Atrás"
          style={({ pressed }) => [styles.backPressable, pressed && styles.backPressablePressed]}
        >
          <FontAwesomeIcon icon={faArrowLeft as any} style={styles.backIcon} />
          <Text style={styles.backText}>Atrás</Text>
        </Pressable>
      </View>        
    )

}

const styles = StyleSheet.create({
  backButton:{
    position: 'absolute',
    top: 40,
    left: 20,
    zIndex: 10,
    padding: 10,
    borderRadius: 8,
    // elevation: 5,
    backgroundColor: 'rgba(255,255,255,0.6)',
  },
  backPressable: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 6,
    // backgroundColor: 'rgba(255,255,255,0.95)',
  },
  backPressablePressed: {
    opacity: 0.7,
  },
  backIcon: {
    color: '#222',
    fontSize: 18,
    marginRight: 8,
  },
  backText: {
    fontSize: 16,
    color: '#222',
  },
});  