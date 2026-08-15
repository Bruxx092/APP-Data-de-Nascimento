import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F8FF',
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },

  header: {
    alignItems: 'center',
    marginBottom: 28,
  },
  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#2457C5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#15213A',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: '#63708A',
    marginTop: 5,
    textAlign: 'center',
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 20,
    shadowColor: '#15213A',
    shadowOpacity: 0.1,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  label: {
    color: '#26344F',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 7,
    marginTop: 4,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#D6DEEC',
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 16,
    color: '#15213A',
    backgroundColor: '#FAFCFF',
    marginBottom: 16,
  },
  errorText: {
    color: '#B42318',
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18,
    marginTop: -8,
    marginBottom: 12,
  },

  primaryButton: {
    backgroundColor: '#2457C5',
    borderRadius: 10,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 3,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  secondaryButton: {
    alignItems: 'center',
    paddingVertical: 13,
    marginTop: 4,
  },
  secondaryButtonText: {
    color: '#2457C5',
    fontSize: 15,
    fontWeight: '700',
  },

  resultCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderLeftWidth: 6,
    padding: 18,
    marginTop: 20,
    alignItems: 'center',
    shadowColor: '#15213A',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  resultGreeting: {
    color: '#63708A',
    fontSize: 15,
  },
  resultAge: {
    color: '#15213A',
    fontSize: 21,
    fontWeight: '800',
    marginTop: 5,
  },
  badge: {
    marginTop: 12,
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 7,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },

  footer: {
    color: '#68758C',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
    marginTop: 20,
  },
});