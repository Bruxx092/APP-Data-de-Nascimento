import { Text, TextInput, View } from 'react-native';
import styles from '../styles/styles';

export default function CampoTexto({ label, ...props }) {
  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        placeholderTextColor="#8A94A6"
        {...props}
      />
    </View>
  );
}
