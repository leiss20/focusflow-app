import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Login() {
  const [phoneNumber, setPhoneNumber] = useState('');

  const handleSubmit = () => {
    if (!phoneNumber.trim()) return;

    console.log('Número:', phoneNumber);
    // luego aquí conectamos navegación
  };

  return (
    <View style={styles.container}>

      {/* Logo (opcional) */}
      <View style={styles.logoContainer}>
        {/* <Logo /> */}
      </View>

      {/* Título */}
      <View style={styles.header}>
        <Text style={styles.title}>Iniciar sesión</Text>
        <Text style={styles.subtitle}>
          Ingresa tu número para continuar.
        </Text>
      </View>

      {/* Input */}
      <View style={styles.form}>

        <Text style={styles.label}>Número de teléfono</Text>

        <View style={styles.inputRow}>

          {/* Código país */}
          <View style={styles.countryBox}>
            <Text style={styles.countryText}>🇨🇴</Text>
            <Text style={styles.countryText}>+57</Text>
          </View>

          {/* Input teléfono */}
          <TextInput
            style={styles.input}
            placeholder="300 123 4567"
            placeholderTextColor="rgba(255,255,255,0.5)"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            keyboardType="phone-pad"
          />

        </View>

        {/* Botón */}
        <TouchableOpacity
          style={styles.button}
          onPress={handleSubmit}
        >
          <Text style={styles.buttonText}>Enviar código</Text>
        </TouchableOpacity>

        {/* Link */}
        <TouchableOpacity>
          <Text style={styles.link}>
            ¿No tienes cuenta? Inicia tu viaje
          </Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    paddingHorizontal: 32,
    paddingVertical: 64,
  },

  logoContainer: {
    alignItems: 'center',
    marginBottom: 60,
  },

  header: {
    marginBottom: 40,
  },

  title: {
    color: 'white',
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 8,
  },

  subtitle: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 16,
  },

  form: {
    flex: 1,
  },

  label: {
    color: 'rgba(255,255,255,0.7)',
    marginBottom: 10,
  },

  inputRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 30,
  },

  countryBox: {
    backgroundColor: '#1E293B',
    padding: 16,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },

  countryText: {
    color: 'white',
    marginRight: 5,
  },

  input: {
    flex: 1,
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 16,
    color: 'white',
  },

  button: {
    backgroundColor: '#3B82F6',
    paddingVertical: 18,
    borderRadius: 20,
    alignItems: 'center',
    marginBottom: 20,
  },

  buttonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },

  link: {
    color: '#3B82F6',
    textAlign: 'center',
  },
});