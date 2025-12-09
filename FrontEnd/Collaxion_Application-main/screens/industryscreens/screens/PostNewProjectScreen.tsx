import React, { useContext, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { DashboardContext } from "../components/DashboardProvider";
import { Header } from "../components/Header";
import { COLORS } from "../constants/colors";
import { styles } from "../constants/styles";

export const PostNewProjectScreen: React.FC = () => {
  const navigation = useNavigation();
  const { addProject } = useContext(DashboardContext)!;
  const [title, setTitle] = useState("");
  const [type, setType] = useState("Research");
  const [description, setDescription] = useState("");

  const handleSave = () => {
    if (!title.trim()) {
      Alert.alert("Missing Information", "Please enter project title");
      return;
    }

    addProject({
      title,
      type,
      image: "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=600&q=80",
      description
    });
    
    Alert.alert(
      "Success",
      "Project added successfully!",
      [{ text: "OK", onPress: () => navigation.goBack() }]
    );
  };

  return (
    <ScrollView style={styles.screenContainer}>
      <Header title="New Project" back={true} />
      <View style={styles.formContainer}>
        <Text style={styles.formLabel}>Project Title *</Text>
        <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="Project Title" />
        
        <Text style={styles.formLabel}>Project Type</Text>
        <View style={styles.typeGrid}>
          {["Research", "Development", "Training", "Consulting"].map(t => (
            <TouchableOpacity
              key={t}
              style={[
                styles.typeOption,
                type === t && styles.typeOptionActive
              ]}
              onPress={() => setType(t)}
            >
              <Text style={[
                styles.typeOptionText,
                type === t && styles.typeOptionTextActive
              ]}>{t}</Text>
            </TouchableOpacity>
          ))}
        </View>
        
        <Text style={styles.formLabel}>Description</Text>
        <TextInput 
          style={[styles.input, styles.textArea]} 
          value={description} 
          onChangeText={setDescription} 
          placeholder="Project description, goals, timeline..." 
          multiline 
        />
        
        <TouchableOpacity style={styles.primaryButton} onPress={handleSave}>
          <Text style={styles.primaryButtonText}>Save Project</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};