import React, { useContext, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import * as ImagePicker from 'expo-image-picker';
import { DashboardContext } from "../components/DashboardProvider";
import { Header } from "../components/Header";
import { COLORS } from "../constants/colors";
import { styles } from "../constants/styles";

export const ProfileScreen: React.FC = () => {
  const navigation = useNavigation();
  const { userProfile, updateProfile } = useContext(DashboardContext)!;
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ ...userProfile });

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (!permissionResult.granted) {
      Alert.alert("Permission Required", "We need access to your photos to update profile picture.");
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });
    
    if (!result.canceled) {
      setFormData({ ...formData, logo: result.assets[0].uri });
    }
  };

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      updateProfile(formData);
      setLoading(false);
      Alert.alert("Success", "Profile updated successfully!");
    }, 1000);
  };

  return (
    <View style={styles.screenContainer}>
      <Header title="Company Profile" back={true} />
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={styles.profileHeaderCard}>
          <TouchableOpacity onPress={pickImage} style={styles.imageWrapper}>
            <Image source={{ uri: formData.logo }} style={styles.profileBigImage} />
            <View style={styles.cameraBtn}>
              <Ionicons name="camera" size={16} color="#fff" />
            </View>
          </TouchableOpacity>
          <Text style={styles.profileName}>{formData.name}</Text>
          <View style={styles.activeTag}>
            <Text style={styles.activeTagText}>Verified Partner</Text>
          </View>
        </View>
        <View style={styles.formContainer}>
          <Text style={styles.sectionHeader}>Company Information</Text>
          <Text style={styles.formLabel}>Company Name</Text>
          <TextInput style={styles.input} value={formData.name} onChangeText={(t) => setFormData({ ...formData, name: t })} />
          <Text style={styles.formLabel}>Industry Sector</Text>
          <TextInput style={styles.input} value={formData.industry} onChangeText={(t) => setFormData({ ...formData, industry: t })} />
          <Text style={styles.formLabel}>Website</Text>
          <TextInput style={styles.input} value={formData.website} onChangeText={(t) => setFormData({ ...formData, website: t })} keyboardType="url" />
          <Text style={styles.formLabel}>About Us</Text>
          <TextInput style={[styles.input, styles.textArea]} value={formData.about} onChangeText={(t) => setFormData({ ...formData, about: t })} multiline numberOfLines={4} />
          <Text style={styles.sectionHeader}>Contact Details</Text>
          <Text style={styles.formLabel}>Email Address</Text>
          <TextInput style={styles.input} value={formData.email} onChangeText={(t) => setFormData({ ...formData, email: t })} keyboardType="email-address" />
          <Text style={styles.formLabel}>Phone Number</Text>
          <TextInput style={styles.input} value={formData.phone} onChangeText={(t) => setFormData({ ...formData, phone: t })} keyboardType="phone-pad" />
          <Text style={styles.formLabel}>Address</Text>
          <TextInput style={styles.input} value={formData.address} onChangeText={(t) => setFormData({ ...formData, address: t })} />
          <TouchableOpacity style={styles.primaryButton} onPress={handleSave} disabled={loading}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.primaryButtonText}>Save Changes</Text>}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};