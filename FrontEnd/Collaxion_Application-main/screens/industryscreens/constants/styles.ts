import { StyleSheet, Dimensions, Platform } from "react-native";
import { COLORS } from "./colors";

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  screenContainer: { flex: 1, backgroundColor: COLORS.background },
  scrollContent: { padding: 20, paddingBottom: 50 },
  header: { 
    backgroundColor: COLORS.white, 
    paddingTop: Platform.OS === 'ios' ? 50 : 40, 
    paddingBottom: 16, 
    paddingHorizontal: 20, 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    elevation: 2 
  },
  headerTitle: { fontSize: 18, fontWeight: '700', color: COLORS.primary },
  greetingText: { fontSize: 12, color: COLORS.textLight },
  headerAvatar: { width: 40, height: 40, borderRadius: 20, borderWidth: 1, borderColor: COLORS.border },
  headerBtn: { padding: 4 },
  aiFab: { 
    width: 42, 
    height: 42, 
    borderRadius: 21, 
    backgroundColor: COLORS.primary, 
    justifyContent: 'center', 
    alignItems: 'center', 
    elevation: 5 
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    padding: 20,
  },
  
  // Dashboard
  statsContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  statCard: { 
    flex: 1, 
    backgroundColor: COLORS.white, 
    padding: 16, 
    borderRadius: 12, 
    marginHorizontal: 5, 
    alignItems: 'center', 
    elevation: 2 
  },
  statNumber: { fontSize: 24, fontWeight: '800', color: COLORS.primary },
  statLabel: { fontSize: 12, color: COLORS.textLight, marginTop: 4 },
  
  mouOverview: { marginBottom: 24 },
  mouStatusGrid: { 
    flexDirection: 'row', 
    flexWrap: 'wrap',
    justifyContent: 'space-between', 
    gap: 10 
  },
  mouStatusCard: { 
    flex: 1,
    minWidth: '22%',
    padding: 16, 
    borderRadius: 12, 
    alignItems: 'center',
    elevation: 2
  },
  mouStatusNumber: { fontSize: 22, fontWeight: '800' },
  mouStatusLabel: { fontSize: 12, fontWeight: '600', marginTop: 4 },

  sectionHeader: { 
    fontSize: 18, 
    fontWeight: '700', 
    color: COLORS.primary, 
    marginBottom: 16, 
    marginTop: 8 
  },
  sectionHeaderRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 16 
  },
  seeAllText: { 
    color: COLORS.primary, 
    fontSize: 14, 
    fontWeight: '600' 
  },

  actionGrid: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    gap: 12, 
    marginBottom: 24 
  },
  actionCard: { 
    flex: 1, 
    minWidth: '22%', 
    backgroundColor: COLORS.white, 
    borderRadius: 16, 
    padding: 16, 
    alignItems: 'center', 
    elevation: 2, 
    marginBottom: 10 
  },
  actionIcon: { 
    width: 50, 
    height: 50, 
    borderRadius: 25, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: 12 
  },
  actionTitle: { 
    fontSize: 13, 
    fontWeight: '600', 
    color: COLORS.text, 
    textAlign: 'center' 
  },

  recentSection: { marginTop: 8 },
  recentMouCard: { 
    backgroundColor: COLORS.white, 
    borderRadius: 16, 
    padding: 16, 
    marginBottom: 12, 
    elevation: 2 
  },
  recentMouHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 12 
  },
  recentMouLogos: { flexDirection: 'row', alignItems: 'center' },
  recentMouLogo: { width: 30, height: 30, borderRadius: 6 },
  recentMouX: { marginHorizontal: 8, color: COLORS.textLight, fontSize: 16 },
  recentMouStatus: { 
    paddingHorizontal: 10, 
    paddingVertical: 4, 
    borderRadius: 20 
  },
  recentMouStatusText: { 
    fontSize: 10, 
    fontWeight: '700', 
    textTransform: 'uppercase' 
  },
  recentMouTitle: { 
    fontSize: 14, 
    fontWeight: '600', 
    color: COLORS.text, 
    marginBottom: 4 
  },
  recentMouUni: { 
    fontSize: 12, 
    color: COLORS.textLight, 
    marginBottom: 8 
  },
  recentMouFooter: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    borderTopWidth: 1, 
    borderColor: COLORS.border, 
    paddingTop: 12 
  },
  recentMouDate: { 
    fontSize: 11, 
    color: COLORS.textLight 
  },

  // MoU Screen
  statsSummary: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  totalMouCard: {
    backgroundColor: COLORS.white,
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 2,
  },
  totalMouNumber: {
    fontSize: 32,
    fontWeight: '800',
    color: COLORS.primary,
  },
  totalMouLabel: {
    fontSize: 14,
    color: COLORS.textLight,
    marginTop: 4,
  },
  tabContainer: { 
    flexDirection: 'row', 
    backgroundColor: COLORS.white, 
    marginHorizontal: 16, 
    marginTop: 16, 
    borderRadius: 12, 
    padding: 4, 
    elevation: 2 
  },
  tab: { 
    flex: 1, 
    paddingVertical: 10, 
    alignItems: 'center', 
    borderRadius: 8 
  },
  activeTab: { backgroundColor: COLORS.primary },
  tabText: { fontSize: 12, fontWeight: '600', color: COLORS.textLight },
  activeTabText: { color: COLORS.white },

  createButton: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    backgroundColor: COLORS.primary, 
    padding: 14, 
    borderRadius: 12, 
    marginBottom: 16 
  },
  createButtonText: { 
    color: '#fff', 
    fontWeight: 'bold', 
    marginLeft: 8, 
    fontSize: 16 
  },

  mouCard: { 
    backgroundColor: COLORS.white, 
    borderRadius: 16, 
    padding: 16, 
    marginBottom: 12, 
    elevation: 2 
  },
  mouCardHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 12 
  },
  mouLogoRow: { flexDirection: 'row', alignItems: 'center' },
  mouSmallLogo: { width: 32, height: 32, borderRadius: 6 },
  mouSmallLogo2: { width: 32, height: 66, borderRadius: 6, resizeMode: 'contain' },
  mouVersus: { marginHorizontal: 8, color: COLORS.textLight, fontSize: 16 },
  statusBadge: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 8, 
    paddingVertical: 4, 
    borderRadius: 12 
  },
  statusDot: { width: 6, height: 6, borderRadius: 3, marginRight: 4 },
  statusText: { 
    fontSize: 10, 
    fontWeight: '700', 
    textTransform: 'uppercase' 
  },
  mouCardNumber: { 
    fontSize: 11, 
    color: COLORS.primary, 
    fontWeight: '600', 
    marginBottom: 4 
  },
  mouCardTitle: { 
    fontSize: 15, 
    fontWeight: '700', 
    color: COLORS.text, 
    marginBottom: 8 
  },
  mouCardInfo: { marginBottom: 12 },
  mouCardInfoItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginBottom: 4 
  },
  mouCardInfoText: { 
    fontSize: 12, 
    color: COLORS.textLight, 
    marginLeft: 6 
  },
  mouCardFooter: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    borderTopWidth: 1, 
    borderColor: COLORS.border, 
    paddingTop: 12 
  },
  mouCardDates: { flex: 1 },
  mouCardDateLabel: { 
    fontSize: 11, 
    color: COLORS.textLight, 
    marginBottom: 2 
  },
  mouCardActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deleteBtn: {
    padding: 8,
    marginRight: 12,
  },
  viewDetailsBtn: { 
    flexDirection: 'row', 
    alignItems: 'center' 
  },
  viewDetailsText: { 
    fontSize: 12, 
    fontWeight: '600', 
    color: COLORS.primary, 
    marginRight: 4 
  },

  emptyState: { 
    alignItems: 'center', 
    paddingVertical: 60 
  },
  emptyStateText: { 
    fontSize: 16, 
    fontWeight: '600', 
    color: COLORS.textLight, 
    marginTop: 12 
  },
  emptyStateSubtext: { 
    fontSize: 14, 
    color: COLORS.textLight, 
    textAlign: 'center', 
    marginTop: 8, 
    paddingHorizontal: 40 
  },

  // MoU Detail Screen
  mouDetailHeader: { 
    backgroundColor: COLORS.white, 
    padding: 24, 
    alignItems: 'center', 
    borderBottomWidth: 1, 
    borderColor: COLORS.border 
  },
  mouDetailLogoRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginBottom: 16 
  },
  mouDetailLogo: { width: 60, height: 60, borderRadius: 8 },
  mouDetailNumber: { 
    fontSize: 12, 
    color: COLORS.primary, 
    fontWeight: '600', 
    marginBottom: 8 
  },
  mouDetailTitle: { 
    fontSize: 18, 
    fontWeight: '700', 
    color: COLORS.text, 
    textAlign: 'center', 
    marginBottom: 16 
  },
  mouDetailInfoRow: { 
    flexDirection: 'row', 
    justifyContent: 'center', 
    gap: 20 
  },
  mouDetailInfo: { flexDirection: 'row', alignItems: 'center' },
  mouDetailInfoText: { 
    fontSize: 12, 
    color: COLORS.textLight, 
    marginLeft: 4 
  },

  detailSection: { 
    backgroundColor: COLORS.white, 
    marginTop: 8, 
    padding: 20 
  },
  sectionTitle: { 
    fontSize: 16, 
    fontWeight: '700', 
    color: COLORS.primary, 
    marginBottom: 16 
  },
  detailGrid: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    marginHorizontal: -8 
  },
  detailItem: { width: '50%', paddingHorizontal: 8, marginBottom: 16 },
  detailLabel: { 
    fontSize: 12, 
    color: COLORS.textLight, 
    marginBottom: 4 
  },
  detailValue: { 
    fontSize: 14, 
    fontWeight: '600', 
    color: COLORS.text 
  },
  descriptionText: { 
    fontSize: 14, 
    color: COLORS.text, 
    lineHeight: 22 
  },
  listItem: { 
    flexDirection: 'row', 
    alignItems: 'flex-start', 
    marginBottom: 12 
  },
  listText: { 
    fontSize: 14, 
    color: COLORS.text, 
    marginLeft: 8, 
    flex: 1, 
    lineHeight: 20 
  },

  signatureContainer: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginTop: 16 
  },
  signatureBox: { 
    flex: 1, 
    alignItems: 'center', 
    padding: 16, 
    backgroundColor: COLORS.accent, 
    borderRadius: 12, 
    marginHorizontal: 4 
  },
  signatureLabel: { 
    fontSize: 12, 
    color: COLORS.textLight, 
    marginBottom: 4 
  },
  signatureName: { 
    fontSize: 14, 
    fontWeight: '600', 
    color: COLORS.text, 
    marginBottom: 2, 
    textAlign: 'center' 
  },
  signatureRole: { 
    fontSize: 12, 
    color: COLORS.textLight, 
    marginBottom: 16, 
    textAlign: 'center' 
  },
  signatureImage: { 
    width: 120, 
    height: 60, 
    resizeMode: 'contain', 
    marginBottom: 16 
  },
  addSignatureBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: COLORS.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderStyle: 'dashed',
    marginBottom: 16,
    width: '100%',
  },
  addSignatureBtnText: {
    marginTop: 8,
    color: COLORS.primary,
    fontSize: 12,
  },
  signatureDate: { 
    paddingTop: 8, 
    borderTopWidth: 1, 
    borderColor: COLORS.border, 
    width: '100%', 
    alignItems: 'center' 
  },
  signatureDateText: { 
    fontSize: 11, 
    color: COLORS.textLight 
  },

  contactInfo: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginBottom: 12 
  },
  contactText: { 
    fontSize: 14, 
    color: COLORS.text, 
    marginLeft: 8 
  },

  actionButtons: { 
    flexDirection: 'row', 
    padding: 20, 
    gap: 12 
  },
  actionBtn: { 
    flex: 1, 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    padding: 16, 
    borderRadius: 12 
  },
  actionBtnText: { 
    color: COLORS.white, 
    fontWeight: '600', 
    marginLeft: 8 
  },
  reviewNotice: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    padding: 16, 
    backgroundColor: COLORS.warning + '20', 
    margin: 20, 
    borderRadius: 12 
  },
  reviewText: { 
    fontSize: 14, 
    color: COLORS.warning, 
    marginLeft: 8, 
    fontWeight: '600' 
  },

  // Create MoU Screen
  partnerLogos: { 
    flexDirection: 'row', 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: 24 
  },
  logoContainer: { alignItems: 'center' },
  partnerLogo: { width: 80, height: 80, resizeMode: 'contain', marginBottom: 8 },
  partnerLabel: { fontSize: 12, color: COLORS.textLight },

  universityPicker: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    gap: 8, 
    marginBottom: 16 
  },
  universityOption: { 
    paddingHorizontal: 16, 
    paddingVertical: 10, 
    borderRadius: 20, 
    borderWidth: 1, 
    borderColor: COLORS.border, 
    backgroundColor: COLORS.white 
  },
  universityOptionActive: { 
    backgroundColor: COLORS.primary, 
    borderColor: COLORS.primary 
  },
  universityOptionText: { fontSize: 12, color: COLORS.text },
  universityOptionTextActive: { 
    color: COLORS.white, 
    fontWeight: '600' 
  },

  typeGrid: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    gap: 8, 
    marginBottom: 16 
  },
  typeOption: { 
    paddingHorizontal: 16, 
    paddingVertical: 10, 
    borderRadius: 20, 
    borderWidth: 1, 
    borderColor: COLORS.border, 
    backgroundColor: COLORS.white 
  },
  typeOptionActive: { 
    backgroundColor: COLORS.primary, 
    borderColor: COLORS.primary 
  },
  typeOptionText: { fontSize: 12, color: COLORS.text },
  typeOptionTextActive: { 
    color: COLORS.white, 
    fontWeight: '600' 
  },

  durationGrid: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    gap: 8, 
    marginBottom: 16 
  },
  durationOption: { 
    paddingHorizontal: 16, 
    paddingVertical: 10, 
    borderRadius: 20, 
    borderWidth: 1, 
    borderColor: COLORS.border, 
    backgroundColor: COLORS.white 
  },
  durationOptionActive: { 
    backgroundColor: COLORS.primary, 
    borderColor: COLORS.primary 
  },
  durationOptionText: { fontSize: 12, color: COLORS.text },
  durationOptionTextActive: { 
    color: COLORS.white, 
    fontWeight: '600' 
  },

  formHint: { 
    fontSize: 11, 
    color: COLORS.textLight, 
    textAlign: 'center', 
    marginTop: 16, 
    fontStyle: 'italic' 
  },

  // Forms
  formContainer: { padding: 20 },
  formLabel: { 
    fontSize: 14, 
    fontWeight: '600', 
    color: COLORS.primary, 
    marginBottom: 8, 
    marginTop: 16 
  },
  input: { 
    backgroundColor: COLORS.white, 
    borderWidth: 1, 
    borderColor: COLORS.border, 
    borderRadius: 12, 
    padding: 14, 
    fontSize: 15, 
    color: COLORS.text 
  },
  textArea: { 
    textAlignVertical: 'top', 
    height: 100, 
    minHeight: 100 
  },
  primaryButton: { 
    backgroundColor: COLORS.primary, 
    padding: 16, 
    borderRadius: 12, 
    alignItems: 'center', 
    marginTop: 32 
  },
  primaryButtonText: { 
    color: COLORS.white, 
    fontSize: 16, 
    fontWeight: '600' 
  },
  disabledButton: {
    opacity: 0.7,
  },

  // Image Upload
  bannerUpload: { 
    width: '100%', 
    height: 180, 
    backgroundColor: '#E5E7EB', 
    borderRadius: 16, 
    marginBottom: 20, 
    overflow: 'hidden', 
    borderWidth: 1, 
    borderColor: '#D1D5DB', 
    borderStyle: 'dashed', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  uploadPlaceholder: { alignItems: 'center' },
  uploadText: { 
    marginTop: 8, 
    color: COLORS.textLight, 
    fontWeight: '500' 
  },
  uploadedBanner: { width: '100%', height: '100%' },

  // Cards
  jobCard: { 
    backgroundColor: COLORS.white, 
    borderRadius: 16, 
    marginBottom: 16, 
    overflow: 'hidden', 
    elevation: 2 
  },
  jobCardImage: { width: '100%', height: 120 },
  jobCardContent: { padding: 16 },
  jobCardTitle: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    color: COLORS.text 
  },
  jobCardCompany: { 
    fontSize: 13, 
    color: COLORS.textLight, 
    marginBottom: 8 
  },
  activeTag: { 
    backgroundColor: COLORS.success + '20', 
    paddingHorizontal: 8, 
    paddingVertical: 4, 
    borderRadius: 6 
  },
  activeTagText: { 
    color: COLORS.success, 
    fontSize: 10, 
    fontWeight: '700', 
    textTransform: 'uppercase' 
  },
  jobFooter: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    borderTopWidth: 1, 
    borderColor: '#F3F4F6', 
    paddingTop: 12, 
    marginTop: 12 
  },
  jobDate: { fontSize: 12, color: '#9CA3AF' },
  jobApps: { 
    fontSize: 12, 
    fontWeight: '600', 
    color: COLORS.primary 
  },

  // Profile Specific
  profileHeaderCard: { 
    backgroundColor: COLORS.white, 
    padding: 20, 
    alignItems: 'center', 
    borderBottomWidth: 1, 
    borderColor: COLORS.border, 
    marginBottom: 10 
  },
  imageWrapper: { position: 'relative', marginBottom: 15 },
  profileBigImage: { 
    width: 100, 
    height: 100, 
    borderRadius: 50, 
    borderWidth: 3, 
    borderColor: COLORS.accent 
  },
  cameraBtn: { 
    position: 'absolute', 
    bottom: 0, 
    right: 0, 
    backgroundColor: COLORS.primary, 
    width: 32, 
    height: 32, 
    borderRadius: 16, 
    justifyContent: 'center', 
    alignItems: 'center', 
    borderWidth: 2, 
    borderColor: '#fff' 
  },
  profileName: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    color: COLORS.primary 
  },

  // Messages & Chat
  chatListItem: { 
    flexDirection: 'row', 
    padding: 16, 
    backgroundColor: COLORS.white, 
    borderBottomWidth: 1, 
    borderColor: '#f0f0f0' 
  },
  chatAvatar: { 
    width: 50, 
    height: 50, 
    borderRadius: 25, 
    marginRight: 15 
  },
  chatContent: { flex: 1, justifyContent: 'center' },
  chatRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center' 
  },
  chatName: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    color: COLORS.primary 
  },
  chatTime: { fontSize: 12, color: COLORS.textLight },
  chatSubtitle: { 
    fontSize: 12, 
    color: COLORS.secondary, 
    marginBottom: 2 
  },
  chatMsg: { 
    fontSize: 14, 
    color: COLORS.textLight, 
    flex: 1 
  },
  unreadBadge: { 
    backgroundColor: COLORS.primary, 
    width: 20, 
    height: 20, 
    borderRadius: 10, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginLeft: 8 
  },
  unreadText: { 
    color: 'white', 
    fontSize: 10, 
    fontWeight: 'bold' 
  },
  chatHeader: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 16, 
    paddingTop: 40, 
    backgroundColor: COLORS.white, 
    elevation: 2 
  },
  chatHeaderAvatar: { 
    width: 40, 
    height: 40, 
    borderRadius: 20, 
    marginHorizontal: 12 
  },
  chatHeaderName: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    color: COLORS.primary 
  },
  chatHeaderStatus: { 
    fontSize: 12, 
    color: COLORS.success 
  },
  msgBubble: { 
    padding: 12, 
    borderRadius: 16, 
    maxWidth: '80%', 
    marginBottom: 10 
  },
  msgMe: { 
    alignSelf: 'flex-end', 
    backgroundColor: COLORS.primary, 
    borderBottomRightRadius: 2 
  },
  msgThem: { 
    alignSelf: 'flex-start', 
    backgroundColor: '#e5e5e5', 
    borderBottomLeftRadius: 2 
  },
  msgTextMe: { color: 'white' },
  msgTextThem: { color: COLORS.text },
  msgTime: { 
    fontSize: 10, 
    marginTop: 4, 
    alignSelf: 'flex-end', 
    color: COLORS.textLight 
  },
  inputArea: { 
    flexDirection: 'row', 
    padding: 10, 
    backgroundColor: COLORS.white, 
    borderTopWidth: 1, 
    borderColor: '#eee', 
    alignItems: 'center' 
  },
  chatInput: { 
    flex: 1, 
    backgroundColor: '#f0f0f0', 
    borderRadius: 20, 
    paddingHorizontal: 15, 
    paddingVertical: 10, 
    marginRight: 10 
  },
  sendBtn: { 
    width: 44, 
    height: 44, 
    borderRadius: 22, 
    backgroundColor: COLORS.primary, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  aiBubble: { 
    padding: 14, 
    borderRadius: 16, 
    maxWidth: '85%', 
    marginBottom: 12 
  },
  aiBot: { 
    alignSelf: 'flex-start', 
    backgroundColor: COLORS.botBubble, 
    borderTopLeftRadius: 2 
  },
  aiUser: { 
    alignSelf: 'flex-end', 
    backgroundColor: COLORS.userBubble, 
    borderTopRightRadius: 2 
  },
  aiIcon: { 
    marginBottom: 6, 
    backgroundColor: COLORS.primary, 
    width: 24, 
    height: 24, 
    borderRadius: 12, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  aiBotText: { color: COLORS.text, lineHeight: 20 },
  aiUserText: { color: COLORS.white, lineHeight: 20 },

  // Drawer
  drawerHeader: { 
    padding: 24, 
    paddingTop: 60, 
    paddingBottom: 24, 
    backgroundColor: COLORS.primary, 
    alignItems: 'center', 
    flexDirection: 'row', 
    borderRadius: 15, 
    borderBottomWidth: 1, 
    borderBottomColor: COLORS.border 
  },
  drawerAvatarLarge: { 
    width: 80, 
    height: 80, 
    borderRadius: 50, 
    borderWidth: 1, 
    borderColor: COLORS.border, 
    marginRight: 16 
  },
  drawerName: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    color: COLORS.white 
  },
  drawerEmail: { 
    fontSize: 12, 
    color: COLORS.textLight 
  },
  logoutBtn: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 20, 
    borderTopWidth: 1, 
    borderTopColor: COLORS.border 
  },
  logoutText: { 
    color: COLORS.danger, 
    fontWeight: '600', 
    marginLeft: 12 
  },
});