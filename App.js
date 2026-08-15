import { SafeAreaProvider } from 'react-native-safe-area-context';
import CalculadoraIdade from './src/screens/CalculadoraIdade';

export default function App() {
  return (
    <SafeAreaProvider>
      <CalculadoraIdade />
    </SafeAreaProvider>
  );
}
