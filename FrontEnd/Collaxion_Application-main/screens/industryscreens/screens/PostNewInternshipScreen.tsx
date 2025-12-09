import React, { useContext, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import * as ImagePicker from 'expo-image-picker';
import { DashboardContext } from "../components/DashboardProvider";
import { Header } from "../components/Header";
import { COLORS } from "../constants/colors";
import { styles } from "../constants/styles";

export const PostNewInternshipScreen: React.FC = () => {
  const navigation = useNavigation();
  const { addInternship } = useContext(DashboardContext)!;
  const [title, setTitle] = useState("");
  const [skills, setSkills] = useState("");
  const [desc, setDesc] = useState("");
  const [image, setImage] = useState<string | null>(null);

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (!permissionResult.granted) {
      Alert.alert("Permission Required", "We need access to your photos to upload images.");
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [16, 9],
      quality: 1,
    });
    if (!result.canceled) setImage(result.assets[0].uri);
  };

  const handlePublish = () => {
    if (!title.trim() || !skills.trim()) {
      Alert.alert("Missing Information", "Please fill required fields");
      return;
    }

    addInternship({
      title,
      company: "Tech Solutions",
      skills,
      image: image || "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80",
      description: desc
    });
    
    Alert.alert(
      "Success",
      "Internship posted successfully!",
      [{ text: "OK", onPress: () => navigation.goBack() }]
    );
  };

  return (
    <ScrollView style={styles.screenContainer}>
      <Header title="New Internship" back={true} />
      <View style={styles.formContainer}>
        <TouchableOpacity style={styles.bannerUpload} onPress={pickImage}>
          {image ? (
            <Image source={{ uri: image }} style={styles.uploadedBanner} />
          ) : (
            <View style={styles.uploadPlaceholder}>
              <Ionicons name="image-outline" size={40} color={COLORS.textLight} />
              <Text style={styles.uploadText}>Upload Cover Image</Text>
            </View>
          )}
        </TouchableOpacity>
        <Text style={styles.formLabel}>Job Title *</Text>
        <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="e.g. React Developer" />
        <Text style={styles.formLabel}>Skills *</Text>
        <TextInput style={styles.input} value={skills} onChangeText={setSkills} placeholder="e.g. JavaScript, React, TypeScript" />
        <Text style={styles.formLabel}>Description</Text>
        <TextInput style={[styles.input, styles.textArea]} value={desc} onChangeText={setDesc} placeholder="Responsibilities, requirements..." multiline />
        <TouchableOpacity style={styles.primaryButton} onPress={handlePublish}>
          <Text style={styles.primaryButtonText}>Publish Internship</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};          