import { StyleSheet } from 'react-native';
import { Colors, Font, Spacing } from './Theme';

export const GlobalStyles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: 20,
    padding: Spacing.lg,
    marginVertical: Spacing.md,
    shadowColor: Colors.primary,
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  button: {
    backgroundColor: Colors.accent,
    borderRadius: 16,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    alignItems: 'center',
  },
  buttonText: {
    color: Colors.text,
    fontFamily: Font.semiBold,
    fontSize: 18,
  },
  title: {
    fontFamily: Font.bold,
    fontSize: 28,
    color: Colors.text,
  },
  subtitle: {
    fontFamily: Font.semiBold,
    fontSize: 20,
    color: Colors.text,
  },
  body: {
    fontFamily: Font.regular,
    fontSize: 16,
    color: Colors.text,
  },
}); 