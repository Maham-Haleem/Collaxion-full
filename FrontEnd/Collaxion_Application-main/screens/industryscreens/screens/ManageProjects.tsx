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

export const ManageProjects: React.FC = () => {
  const navigation = useNavigation<any>();
  const { projects } = useContext(DashboardContext)!;
  
  return (
    <View style={styles.screenContainer}>
      <Header title="Projects" back={true} />
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <TouchableOpacity style={styles.createButton} onPress={() => navigation.navigate("PostNewProject")}>
          <Ionicons name="add" size={24} color="#fff" />
          <Text style={styles.createButtonText}>Add New Project</Text>
        </TouchableOpacity>
        <Text style={styles.sectionHeader}>Current Projects</Text>
        {projects.map((item: any) => (
          <View key={item.id} style={styles.jobCard}>
            <Image source={{ uri: item.image }} style={styles.jobCardImage} />
            <View style={styles.jobCardContent}>
              <Text style={styles.jobCardTitle}>{item.title}</Text>
              <Text style={styles.jobCardCompany}>{item.type} Project</Text>
              <View style={styles.jobFooter}>
                <Text style={styles.jobDate}>Started: {item.date}</Text>
                <Text style={styles.jobApps}>{item.applications} Applications</Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};