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
import { DashboardContext } from "../components/DashboardProvider";
import { Header } from "../components/Header";
import { COLORS } from "../constants/colors";
import { styles } from "../constants/styles";

export const CreateMoUScreen: React.FC = () => {
  const navigation = useNavigation();
  const { addMoU, userProfile } = useContext(DashboardContext)!;
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    university: "Riphah International University",
    dept: "",
    type: "",
    duration: "1 Year",
    title: "",
    description: "",
    objectives: "",
    terms: "",
    contactPerson: "",
    contactEmail: "",
    contactPhone: ""
  });

  const universityLogos = {
    "Riphah International University": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAA3lBMVEX///8YRHTDw8PH0dz7+/vGxsbMzMzAwMDIyMjQ0NAAM2oAKWTU1NQAJ2MUQnMlTXvy8vIANWvf39/29vYAOm4AMWrl5eXW3ubx9Pfu7u7Z2dnjmgC5xdMAO27j4+NbdpdpgJ6FmbE/Y4vj6O7d4+qWqL16jKezv86hscQAH2LkoCHloSW0wM+ls8TjlwD88+Ty0qD9+fE8Xob23rnwyo/02a356tFTbpGDlq8tUX3twHbqtFrsu2v02aznpzb78N7orEcAAFfvx4bj07Xxzpbnqj/45cYAGFwADlkAGl6stjuXAAATNElEQVR4nO1dDXuayBYeYERRRPkQUDCAiBoTkkjbIE02yc1tu3f//x+658wAMdl2u7v9kPThfZ42CJhnXs73mRlCSIsWLVq0aNGiRYsWLVq0aNGiRYsWLVq0aNNMfwfTvsHbbRqGZR1LcpZjhP9jVrGdW/Z0OWzz99xfln/A+6mS0cA5S5zn+XkefLvbF/3Jfaf2dz+dfH0R5P6Dcfwvu3M2v0PWz1+G0r78Ldj9b3f1s7N7ffd6T4zrh33bP7qnL9bzq79/2+3fdv/4/Zl//fU/zi/cfeSneX1+c/9h//R8/2p/si/fXt9/+vLt9c3bR//v9st//xfsD3/b7d/v7//39e1v98svv/63u/2vdv8Lu8PX2/7z+/1/v2z/efvz/wL6j/8H1pivt0V3T8wAAAAASUVORK5CYII=",
    "NUST University": "https://upload.wikimedia.org/wikipedia/en/thumb/7/7f/National_University_of_Sciences_and_Technology_logo.png/220px-National_University_of_Sciences_and_Technology_logo.png",
    "LUMS University": "https://upload.wikimedia.org/wikipedia/en/thumb/1/19/LUMS_logo.png/220px-LUMS_logo.png",
    "Other": "https://ui-avatars.com/api/?name=University&background=193648&color=fff&size=256"
  };

  const handleCreate = async () => {
    if (!formData.dept || !formData.type || !formData.title) {
      Alert.alert("Missing Information", "Please fill all required fields");
      return;
    }

    setLoading(true);

    const result = await addMoU(formData);
    
    setLoading(false);

    if (result.success) {
      Alert.alert(
        "MoU Created",
        "Draft MoU has been created successfully",
        [{ text: "OK", onPress: () => navigation.goBack() }]
      );
    } else {
      Alert.alert("Error", result.error || "Failed to create MoU");
    }
  };

  return (
    <ScrollView style={styles.screenContainer}>
      <Header title="Create New MoU" back={true} />
      
      <View style={styles.formContainer}>
        {/* Partner Logos */}
        <View style={styles.partnerLogos}>
          <View style={styles.logoContainer}>
            <Image source={{ uri: userProfile.logo }} style={styles.partnerLogo} />
            <Text style={styles.partnerLabel}>Your Company</Text>
          </View>
          <Ionicons name="swap-horizontal" size={24} color={COLORS.primary} />
          <View style={styles.logoContainer}>
            <Image source={{ uri: universityLogos[formData.university] }} style={styles.partnerLogo} />
            <Text style={styles.partnerLabel}>University Partner</Text>
          </View>
        </View>

        <Text style={styles.formLabel}>University *</Text>
        <View style={styles.universityPicker}>
          {["Riphah International University", "NUST University", "LUMS University", "Other"].map(uni => (
            <TouchableOpacity
              key={uni}
              style={[
                styles.universityOption,
                formData.university === uni && styles.universityOptionActive
              ]}
              onPress={() => setFormData({...formData, university: uni})}
            >
              <Text style={[
                styles.universityOptionText,
                formData.university === uni && styles.universityOptionTextActive
              ]}>{uni}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.formLabel}>Department *</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Software Engineering Department"
          value={formData.dept}
          onChangeText={text => setFormData({...formData, dept: text})}
        />

        <Text style={styles.formLabel}>Agreement Type *</Text>
        <View style={styles.typeGrid}>
          {["Research Collaboration", "Training & Placement", "Technology Transfer", "Student Internships", "Faculty Exchange"].map(type => (
            <TouchableOpacity
              key={type}
              style={[
                styles.typeOption,
                formData.type === type && styles.typeOptionActive
              ]}
              onPress={() => setFormData({...formData, type})}
            >
              <Text style={[
                styles.typeOptionText,
                formData.type === type && styles.typeOptionTextActive
              ]}>{type}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.formLabel}>Duration *</Text>
        <View style={styles.durationGrid}>
          {["6 Months", "1 Year", "2 Years", "3 Years", "5 Years"].map(duration => (
            <TouchableOpacity
              key={duration}
              style={[
                styles.durationOption,
                formData.duration === duration && styles.durationOptionActive
              ]}
              onPress={() => setFormData({...formData, duration})}
            >
              <Text style={[
                styles.durationOptionText,
                formData.duration === duration && styles.durationOptionTextActive
              ]}>{duration}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.formLabel}>Agreement Title *</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Industry-Academia Research Collaboration Agreement"
          value={formData.title}
          onChangeText={text => setFormData({...formData, title: text})}
        />

        <Text style={styles.formLabel}>Description</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Brief description of the collaboration..."
          value={formData.description}
          onChangeText={text => setFormData({...formData, description: text})}
          multiline
          numberOfLines={3}
        />

        <Text style={styles.formLabel}>Objectives (One per line)</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="• Joint research publications\n• Student internship programs\n• Faculty exchange programs"
          value={formData.objectives}
          onChangeText={text => setFormData({...formData, objectives: text})}
          multiline
          numberOfLines={4}
        />

        <Text style={styles.formLabel}>Terms & Conditions (One per line)</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="• Duration: 2 years renewable\n• Intellectual property shared 60-40\n• Minimum 10 internships per year"
          value={formData.terms}
          onChangeText={text => setFormData({...formData, terms: text})}
          multiline
          numberOfLines={4}
        />

        <Text style={styles.sectionTitle}>Contact Information</Text>
        
        <Text style={styles.formLabel}>Contact Person</Text>
        <TextInput
          style={styles.input}
          placeholder="University liaison officer name"
          value={formData.contactPerson}
          onChangeText={text => setFormData({...formData, contactPerson: text})}
        />

        <Text style={styles.formLabel}>Contact Email</Text>
        <TextInput
          style={styles.input}
          placeholder="liaison@university.edu.pk"
          value={formData.contactEmail}
          onChangeText={text => setFormData({...formData, contactEmail: text})}
          keyboardType="email-address"
        />

        <Text style={styles.formLabel}>Contact Phone</Text>
        <TextInput
          style={styles.input}
          placeholder="+92 300 0000000"
          value={formData.contactPhone}
          onChangeText={text => setFormData({...formData, contactPhone: text})}
          keyboardType="phone-pad"
        />

        <TouchableOpacity 
          style={[styles.primaryButton, loading && styles.disabledButton]} 
          onPress={handleCreate}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={COLORS.white} />
          ) : (
            <Text style={styles.primaryButtonText}>Create MoU Draft</Text>
          )}
        </TouchableOpacity>

        <Text style={styles.formHint}>
          * Required fields. The MoU will be created as a draft and can be activated after review.
        </Text>
      </View>
    </ScrollView>
  );
};