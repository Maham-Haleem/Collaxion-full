import React, { useContext, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import * as ImagePicker from 'expo-image-picker';
import { DashboardContext } from "../components/DashboardProvider";
import { Header } from "../components/Header";
import { COLORS } from "../constants/colors";
import { styles } from "../constants/styles";

interface MoUDetailScreenProps {
  route: any;
}

export const MoUDetailScreen: React.FC<MoUDetailScreenProps> = ({ route }) => {
  const navigation = useNavigation();
  const { mou } = route.params;
  const { updateMouStatus, deleteMou, fetchMous } = useContext(DashboardContext)!;
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [industrySignature, setIndustrySignature] = useState(mou.industrySignatureImage || '');
  const [universitySignature, setUniversitySignature] = useState(mou.universitySignatureImage || '');
  const [industrySignatory, setIndustrySignatory] = useState(mou.industrySignatoryName || mou.industrySignatory || 'To be signed');
  const [universitySignatory, setUniversitySignatory] = useState(mou.universitySignatoryName || mou.universitySignatory || 'To be signed');

  const API_BASE_URL = "http://192.168.18.18:5000/api";

  const refreshMoUData = async () => {
    try {
      setRefreshing(true);
      await fetchMous();
      setRefreshing(false);
    } catch (error) {
      console.error("Error refreshing MoU data:", error);
      setRefreshing(false);
    }
  };

  const uploadSignatureToServer = async (type: 'industry' | 'university', result: any, signatoryName: string) => {
    try {
      setLoading(true);
      const signatureImage = `data:image/jpeg;base64,${result.assets[0].base64}`;
      const today = new Date().toISOString().split('T')[0];
      
      const signatureData = {
        [type === 'industry' ? 'industrySignatureImage' : 'universitySignatureImage']: signatureImage,
        [type === 'industry' ? 'industrySignatoryName' : 'universitySignatoryName']: signatoryName,
        [type === 'industry' ? 'industrySignedDate' : 'universitySignedDate']: today,
        [type === 'industry' ? 'industrySignatureStatus' : 'universitySignatureStatus']: 'signed'
      };

      const response = await fetch(`${API_BASE_URL}/mou/${mou._id || mou.id}/add-signature`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(signatureData),
      });

      const responseData = await response.json();
      
      if (response.ok) {
        Alert.alert('Success', 'Signature uploaded successfully!');
        
        if (type === 'industry') {
          setIndustrySignature(signatureImage);
          setIndustrySignatory(signatoryName);
        } else {
          setUniversitySignature(signatureImage);
          setUniversitySignatory(signatoryName);
        }
        
        await refreshMoUData();
      } else {
        Alert.alert('Error', responseData.message || 'Failed to upload signature');
      }
    } catch (error) {
      console.error('Error uploading signature:', error);
      Alert.alert('Error', 'Failed to connect to server');
    } finally {
      setLoading(false);
    }
  };

  const uploadSignature = async (type: 'industry' | 'university') => {
    try {
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (!permissionResult.granted) {
        Alert.alert('Permission Required', 'We need access to your photos to upload signatures.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 1],
        quality: 0.8,
        base64: true,
      });

      if (!result.canceled) {
        Alert.prompt(
          'Signatory Details',
          'Enter signatory name for the signature:',
          [
            { text: 'Cancel', style: 'cancel' },
            { 
              text: 'Save', 
              onPress: async (signatoryName) => {
                if (!signatoryName || signatoryName.trim() === '') {
                  Alert.alert('Error', 'Signatory name is required');
                  return;
                }
                await uploadSignatureToServer(type, result, signatoryName);
              }
            }
          ],
          'plain-text'
        );
      }
    } catch (error) {
      console.error('Error uploading signature:', error);
      Alert.alert('Error', 'Failed to upload signature');
    }
  };

  const handleActivateMou = async () => {
    setLoading(true);
    const success = await updateMouStatus(mou._id || mou.id, 'Active', 'active');
    setLoading(false);
    
    if (success) {
      Alert.alert('Success', 'MoU activated successfully!');
      navigation.goBack();
    } else {
      Alert.alert('Error', 'Failed to activate MoU');
    }
  };

  const handleDeleteMou = async () => {
    Alert.alert(
      "Delete MoU",
      "Are you sure you want to delete this MoU? This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Delete", 
          style: "destructive",
          onPress: async () => {
            setLoading(true);
            const success = await deleteMou(mou._id || mou.id);
            setLoading(false);
            
            if (success) {
              Alert.alert('Success', 'MoU deleted successfully!');
              navigation.goBack();
            } else {
              Alert.alert('Error', 'Failed to delete MoU');
            }
          }
        }
      ]
    );
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active': return COLORS.success;
      case 'draft': return COLORS.warning;
      case 'expired': return COLORS.danger;
      case 'expiring': return COLORS.warning;
      default: return COLORS.textLight;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'active': return COLORS.success;
      case 'draft': return COLORS.warning;
      case 'expired': return COLORS.danger;
      case 'expiring': return COLORS.warning;
      default: return COLORS.textLight;
    }
  };

  if (loading && !refreshing) {
    return (
      <View style={styles.screenContainer}>
        <Header title="MoU Details" back={true} />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text>Loading MoU details...</Text>
        </View>
      </View>
    );
  }

  return (
    <ScrollView 
      style={styles.screenContainer}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={refreshMoUData}
          colors={[COLORS.primary]}
          tintColor={COLORS.primary}
        />
      }
    >
      <Header title="MoU Details" back={true} />
      
      {/* Header Section */}
      <View style={styles.mouDetailHeader}>
        <View style={styles.mouDetailLogoRow}>
          <Image source={{ uri: mou.universityLogo }} style={styles.mouDetailLogo} />
          <Ionicons name="swap-horizontal" size={24} color={COLORS.primary} />
          <Image source={{ uri: mou.industryLogo }} style={styles.mouDetailLogo} />
        </View>
        
        <View style={[styles.statusBadge, { backgroundColor: getCategoryColor(mou.category) + '20' }]}>
          <View style={[styles.statusDot, { backgroundColor: getStatusColor(mou.status) }]} />
          <Text style={[styles.statusText, { color: getStatusColor(mou.status) }]}>{mou.status}</Text>
        </View>
        
        <Text style={styles.mouDetailNumber}>{mou.mouNumber}</Text>
        <Text style={styles.mouDetailTitle}>{mou.title}</Text>
        
        <View style={styles.mouDetailInfoRow}>
          <View style={styles.mouDetailInfo}>
            <Ionicons name="business" size={16} color={COLORS.primary} />
            <Text style={styles.mouDetailInfoText}>{mou.university}</Text>
          </View>
          <View style={styles.mouDetailInfo}>
            <Ionicons name="location" size={16} color={COLORS.primary} />
            <Text style={styles.mouDetailInfoText}>{mou.department || mou.dept}</Text>
          </View>
        </View>
      </View>

      {/* Details Section */}
      <View style={styles.detailSection}>
        <Text style={styles.sectionTitle}>Agreement Details</Text>
        
        <View style={styles.detailGrid}>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Type</Text>
            <Text style={styles.detailValue}>{mou.type}</Text>
          </View>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Duration</Text>
            <Text style={styles.detailValue}>{mou.duration}</Text>
          </View>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Start Date</Text>
            <Text style={styles.detailValue}>{mou.startDate}</Text>
          </View>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>End Date</Text>
            <Text style={styles.detailValue}>{mou.endDate}</Text>
          </View>
        </View>
      </View>

      {/* Description */}
      <View style={styles.detailSection}>
        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.descriptionText}>{mou.description}</Text>
      </View>

      {/* Objectives */}
      {mou.objectives && mou.objectives.length > 0 && (
        <View style={styles.detailSection}>
          <Text style={styles.sectionTitle}>Objectives</Text>
          {mou.objectives.map((objective: string, index: number) => (
            <View key={index} style={styles.listItem}>
              <Ionicons name="checkmark-circle" size={16} color={COLORS.success} />
              <Text style={styles.listText}>{objective}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Terms & Conditions */}
      {mou.terms && mou.terms.length > 0 && (
        <View style={styles.detailSection}>
          <Text style={styles.sectionTitle}>Terms & Conditions</Text>
          {mou.terms.map((term: string, index: number) => (
            <View key={index} style={styles.listItem}>
              <Ionicons name="document-text" size={16} color={COLORS.primary} />
              <Text style={styles.listText}>{term}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Digital Signatures Section */}
      <View style={styles.detailSection}>
        <Text style={styles.sectionTitle}>Digital Signatures</Text>
        
        <View style={styles.signatureContainer}>
          {/* Industry Signature */}
          <View style={styles.signatureBox}>
            <Text style={styles.signatureLabel}>Company Partner</Text>
            <Text style={styles.signatureName}>{industrySignatory}</Text>
            <Text style={styles.signatureRole}>Tech Solutions</Text>
            
            {industrySignature ? (
              <Image source={{ uri: industrySignature }} style={styles.signatureImage} />
            ) : (
              <TouchableOpacity 
                style={styles.addSignatureBtn}
                onPress={() => uploadSignature('industry')}
                disabled={loading}
              >
                <Ionicons name="add-circle-outline" size={30} color={COLORS.primary} />
                <Text style={styles.addSignatureBtnText}>Upload Company Signature</Text>
              </TouchableOpacity>
            )}
            <View style={styles.signatureDate}>
              <Text style={styles.signatureDateText}>
                {mou.startDate ? `Date: ${mou.startDate}` : 'Date: To be signed'}
              </Text>
            </View>
          </View>

          {/* University Signature */}
          <View style={styles.signatureBox}>
            <Text style={styles.signatureLabel}>University</Text>
            <Text style={styles.signatureName}>{universitySignatory}</Text>
            <Text style={styles.signatureRole}>{mou.university}</Text>
            
            {universitySignature ? (
              <Image source={{ uri: universitySignature }} style={styles.signatureImage} />
            ) : (
              <TouchableOpacity 
                style={styles.addSignatureBtn}
                onPress={() => uploadSignature('university')}
                disabled={loading}
              >
                <Ionicons name="add-circle-outline" size={30} color={COLORS.primary} />
                <Text style={styles.addSignatureBtnText}>Upload University Signature</Text>
              </TouchableOpacity>
            )}
            <View style={styles.signatureDate}>
              <Text style={styles.signatureDateText}>
                {mou.startDate ? `Date: ${mou.startDate}` : 'Date: To be signed'}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Contact Information */}
      <View style={styles.detailSection}>
        <Text style={styles.sectionTitle}>Contact Information</Text>
        <View style={styles.contactInfo}>
          <Ionicons name="person" size={16} color={COLORS.primary} />
          <Text style={styles.contactText}>{mou.contactPerson}</Text>
        </View>
        <View style={styles.contactInfo}>
          <Ionicons name="mail" size={16} color={COLORS.primary} />
          <Text style={styles.contactText}>{mou.contactEmail}</Text>
        </View>
        <View style={styles.contactInfo}>
          <Ionicons name="call" size={16} color={COLORS.primary} />
          <Text style={styles.contactText}>{mou.contactPhone}</Text>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        {mou.status === 'Draft' && (
          <>
            <TouchableOpacity 
              style={[styles.actionBtn, { backgroundColor: COLORS.success }]}
              onPress={handleActivateMou}
              disabled={loading}
            >
              <Ionicons name="checkmark-circle" size={20} color={COLORS.white} />
              <Text style={styles.actionBtnText}>Activate MoU</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.actionBtn, { backgroundColor: COLORS.danger }]}
              onPress={handleDeleteMou}
              disabled={loading}
            >
              <Ionicons name="trash" size={20} color={COLORS.white} />
              <Text style={styles.actionBtnText}>Delete Draft</Text>
            </TouchableOpacity>
          </>
        )}

        {mou.status === 'Active' && (
          <TouchableOpacity 
            style={[styles.actionBtn, { backgroundColor: COLORS.danger }]}
            onPress={handleDeleteMou}
            disabled={loading}
          >
            <Ionicons name="trash" size={20} color={COLORS.white} />
            <Text style={styles.actionBtnText}>Delete MoU</Text>
          </TouchableOpacity>
        )}

        {(mou.status === 'Expired' || mou.category === 'expired') && (
          <TouchableOpacity 
            style={[styles.actionBtn, { backgroundColor: COLORS.danger }]}
            onPress={handleDeleteMou}
            disabled={loading}
          >
            <Ionicons name="trash" size={20} color={COLORS.white} />
            <Text style={styles.actionBtnText}>Delete MoU</Text>
          </TouchableOpacity>
        )}
      </View>

      {mou.status === 'Active' && mou.nextReview && (
        <View style={styles.reviewNotice}>
          <Ionicons name="calendar" size={20} color={COLORS.warning} />
          <Text style={styles.reviewText}>Next Review: {mou.nextReview}</Text>
        </View>
      )}
    </ScrollView>
  );
};