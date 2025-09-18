import { StyleSheet, Platform } from 'react-native';

// Common colors
const colors = {
  primary: '#40916c',
  primaryLight: '#e9f5ee',
  secondary: '#2d6a4f',
  background: '#f8f9fa',
  surface: '#ffffff',
  text: {
    primary: '#1b4332',
    secondary: '#495057',
    light: '#6c757d',
  },
  border: '#e9ecef',
  success: '#28a745',
  danger: '#dc3545',
  info: '#007bff',
};

// Base styles
export const baseStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 24,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text.primary,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: colors.text.secondary,
    textAlign: 'center',
    marginBottom: 4,
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.text.primary,
    marginBottom: 16,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 32,
    alignItems: 'center',
    elevation: 2,
  },
  buttonText: {
    color: colors.surface,
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  iconButton: {
    backgroundColor: colors.primaryLight,
    borderRadius: 8,
    padding: 8,
    marginVertical: 4,
  },
});

// Home screen styles
export const homeScreenStyles = StyleSheet.create({
  hero: {
    alignItems: 'center',
    backgroundColor: '#e9f5ee',
    borderRadius: 20,
    paddingVertical: 24,
    paddingHorizontal: 20,
    marginTop: 16,
    marginHorizontal: 16,
    elevation: 2,
  },
  heroIcon: {
    marginBottom: 12,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1b4332',
    marginBottom: 8,
    textAlign: 'center',
    lineHeight: 32,
  },
  heroSubtitle: {
    fontSize: 16,
    color: '#40916c',
    textAlign: 'center',
    marginBottom: 4,
    lineHeight: 22,
    paddingHorizontal: 8,
  },
  featureGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginTop: 20,
  },
  featureItem: {
    width: '48%', // Slightly increased for better spacing
    backgroundColor: '#f6fff8',
    borderRadius: 16,
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 12,
    marginBottom: 16,
    elevation: 1,
  },
  featureText: {
    marginTop: 12,
    fontSize: 15,
    color: '#1b4332',
    textAlign: 'center',
    fontWeight: '500',
    lineHeight: 20,
  },
  statsCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 24,
    elevation: 2,
  },
  statsText: {
    fontSize: 18,
    color: '#2d6a4f',
    fontWeight: 'bold',
    marginBottom: 16,
  },
  actionButton: {
    backgroundColor: '#40916c',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 32,
    width: '100%',
    alignItems: 'center',
    elevation: 2,
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});

// View screen styles
export const viewScreenStyles = StyleSheet.create({
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
    backgroundColor: colors.primaryLight,
    marginHorizontal: 8,
    marginTop: 24,
    marginBottom: 20,
    borderRadius: 20,
    elevation: 2,
  },
  emptyStateText: {
    fontSize: 18,
    color: colors.text.primary,
    marginBottom: 8,
    textAlign: 'center',
    fontWeight: '500',
  },
  infoCard: {
    backgroundColor: colors.surface,
    padding: 20,
    borderRadius: 20,
    marginHorizontal: 8,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    minWidth: 0,
  },
  profileImage: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginRight: 16,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  textContainer: {
    flex: 1,
    minWidth: 0,
  },
  infoSectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text.primary,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 16,
    color: colors.text.secondary,
    lineHeight: 22,
  },
  actionsContainer: {
    flexDirection: 'column', // Changed to vertical layout
    alignItems: 'center',
    justifyContent: 'flex-start', // Align to top
    marginLeft: 8,
    gap: 4, // Reduced gap between buttons
  },
  editButton: {
    backgroundColor: colors.primaryLight,
    borderRadius: 6, // Smaller radius
    width: 32, // Fixed smaller width
    height: 32, // Fixed smaller height
    elevation: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButton: {
    backgroundColor: '#ffebee',
    borderRadius: 6,
    width: 32,
    height: 32,
    elevation: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionHeader: {
    backgroundColor: colors.primaryLight,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 20,
    marginHorizontal: 8,
    marginTop: 24,
    marginBottom: 16,
    elevation: 1,
  },
  sectionHeaderText: {
    fontSize: 18,
    color: colors.text.primary,
    fontWeight: 'bold',
    textAlign: 'center',
  }
});

// Input screen styles
export const inputScreenStyles = StyleSheet.create({
  // Stage/Section styles
  section: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  sectionHeader: {
    backgroundColor: colors.primaryLight,
    marginHorizontal: -20,
    marginTop: -20,
    marginBottom: 16,
    padding: 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text.primary,
    marginLeft: 12,
  },
  sectionIcon: {
    color: colors.primary,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.text.secondary,
    marginBottom: 8,
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.text.primary,
  },
  multilineInput: {
    height: 100,
    textAlignVertical: 'top',
  },
  uploadButton: {
    backgroundColor: colors.secondary,  // Changed to darker green
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 32,
    alignItems: 'center',
    marginBottom: 16,
    elevation: 2,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  uploadButtonText: {
    color: colors.surface,
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 0.5,
    marginLeft: 8,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignSelf: 'center',
    marginBottom: 20,
    borderWidth: 3,
    borderColor: colors.secondary,  // Changed to match theme
  },
  saveButton: {
    backgroundColor: colors.primary,  // Using primary green
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 32,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 12,
    elevation: 2,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  saveButtonText: {
    color: colors.surface,
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 0.5,
    marginLeft: 8,
  },
  clearButton: {
    backgroundColor: colors.danger,
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 32,
    alignItems: 'center',
    marginBottom: 20,
    elevation: 2,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  clearButtonText: {
    color: colors.surface,
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 0.5,
    marginLeft: 8,
  },
  inputError: {
    borderColor: colors.danger,
    borderWidth: 1,
  },
  errorText: {
    color: colors.danger,
    fontSize: 12,
    marginTop: 4,
  },
  actionsContainer: {
    marginTop: 24,
    marginBottom: 32,
    gap: 12,
  },
  dateInput: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingRight: 16,
  },
  dateText: {
    fontSize: 16,
    color: colors.text.primary,
  },
  placeholderText: {
    color: colors.text.secondary,
  },
});

// Modal styles
export const modalStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 24,
    width: '85%',
    maxHeight: '80%',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  imageContainer: {
    backgroundColor: colors.primaryLight,
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 20,
    width: '100%',
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 8,
    borderWidth: 3,
    borderColor: colors.primary,
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text.primary,
    marginBottom: 4,
    marginTop: 12,
  },
  infoValue: {
    fontSize: 16,
    color: colors.text.secondary,
    marginBottom: 12,
    lineHeight: 22,
  },
  closeButton: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 32,
    alignItems: 'center',
    marginTop: 24,
    elevation: 2,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  closeButtonText: {
    color: colors.surface,
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 0.5,
    marginLeft: 8,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 12,
    width: '100%',
  },
  header: {
    backgroundColor: colors.primaryLight,
    padding: 20,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    marginBottom: 16,
    marginHorizontal: -24,
    marginTop: -24,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text.primary,
    textAlign: 'center',
  },
});

// Common styles
export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.surface,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    elevation: 2,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text.primary,
  },
  content: {
    flex: 1,
    marginBottom: 65, // Add space for the tab bar
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.primaryLight,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: Platform.OS === 'ios' ? 64 : 56,
    justifyContent: 'center', // Changed from space-between
    paddingHorizontal: 0, // Removed horizontal padding
  },
  tabItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    paddingHorizontal: 0, // Removed horizontal padding
  },
  activeTab: {
    backgroundColor: colors.primaryLight,
    borderRadius: 0, // Removed border radius
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    width: '100%', // Added full width
    height: '100%', // Added full height
  },
  tabText: {
    fontSize: 14,
    color: colors.text.secondary,
    fontWeight: '500',
    marginLeft: 8,
  },
  activeTabText: {
    color: colors.primary,
    fontWeight: 'bold',
  },
  tabIcon: {
    marginRight: 4, // Add margin to separate from text
  },
  activeTabIcon: {
    color: colors.primary,
  },
  inactiveTabIcon: {
    color: colors.text.secondary,
  }
});

// Export all style objects
export { colors };
