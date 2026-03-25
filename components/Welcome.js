import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
export default function Welcome() {

  const router = useRouter();
  return (
    <View style={styles.container}>
      
      <View style={styles.topSection}>
        <View style={styles.textContainer}>
          <Text style={styles.title}>FocusFlow</Text>
          <Text style={styles.subtitle}>
            Enfócate en lo que importa.
          </Text>
        </View>
      </View>

      <View style={styles.bottomSection}>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => router.push('/login')}
        >
          <Text style={styles.primaryText}>Iniciar sesión</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => router.push('/signup')}
        >
          <Text style={styles.secondaryText}>Crear cuenta</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    justifyContent: 'space-between',
    paddingHorizontal: 32,
    paddingVertical: 64,
  },

  topSection: {
    alignItems: 'center',
    marginTop: 40,
  },

  textContainer: {
    alignItems: 'center',
    marginTop: 24,
  },

  title: {
    color: 'white',
    fontSize: 28,
    fontWeight: '600',
  },

  subtitle: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 8,
  },

  bottomSection: {
    width: '100%',
    marginBottom: 40,
  },

  primaryButton: {
    backgroundColor: '#3B82F6',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 12,
  },

  primaryText: {
    color: 'white',
    fontWeight: '500',
  },

  secondaryButton: {
    borderWidth: 2,
    borderColor: '#3B82F6',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
  },

  secondaryText: {
    color: '#3B82F6',
    fontWeight: '500',
  },
});