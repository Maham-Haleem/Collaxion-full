import React, { useContext } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { DashboardContext } from "../components/DashboardProvider";
import { Header } from "../components/Header";
import { COLORS } from "../constants/colors";
import { styles } from "../constants/styles";

export const InternshipsMainScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { internships } = useContext(DashboardContext)!;
  
  return (
    <View style={styles.screenContainer}>
      <Header title="Internships" back={true} />
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <TouchableOpacity style={styles.createButton} onPress={() => navigation.navigate("PostNewInternship")}>
          <Ionicons name="add-circle" size={24} color={COLORS.white} />
          <Text style={styles.createButtonText}>Post New Internship</Text>
        </TouchableOpacity>
        <Text style={styles.sectionHeader}>Active Listings</Text>
        {internships.map((item: any) => (
          <View key={item.id} style={styles.jobCard}>
            <Image source={{ uri: item.image }} style={styles.jobCardImage} />
            <View style={styles.jobCardContent}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={styles.jobCardTitle}>{item.title}</Text>
                <View style={styles.activeTag}><Text style={styles.activeTagText}>Active</Text></View>
              </View>
              <Text style={styles.jobCardCompany}>{item.company}</Text>
              <View style={styles.jobFooter}>
                <Text style={styles.jobDate}>Posted: {item.date}</Text>
                <Text style={styles.jobApps}>{item.applications} Applicants</Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};