import React, { useContext } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  DrawerContentScrollView,
  DrawerItemList,
} from "@react-navigation/drawer";
import { useNavigation } from "@react-navigation/native";
import { DashboardContext } from "./DashboardProvider";
import { COLORS } from "../constants/colors";

export const CustomDrawer = (props: any) => {
  const { userProfile } = useContext(DashboardContext)!;
  const navigation = useNavigation<any>();

  return (
    <DrawerContentScrollView {...props} contentContainerStyle={{ backgroundColor: COLORS.white, flex: 1 }}>
      <View style={styles.drawerHeader}>
        <Image source={{ uri: userProfile.logo }} style={styles.drawerAvatarLarge} />
        <View>
          <Text style={styles.drawerName}>{userProfile.name}</Text>
          <Text style={styles.drawerEmail}>Industry Partner</Text>
        </View>
      </View>
      <View style={{ flex: 1, paddingTop: 10 }}>
        <DrawerItemList {...props} 
          activeBackgroundColor={COLORS.accent} 
          activeTintColor={COLORS.primary} 
          inactiveTintColor={COLORS.textLight} 
          itemStyle={{ borderRadius: 8, marginHorizontal: 8 }} 
        />
      </View>
      <TouchableOpacity
        style={styles.logoutBtn}
        onPress={() =>
          Alert.alert(
            "Logout",
            "Are you sure you want to logout?",
            [
              { text: "Cancel", style: "cancel" },
              { text: "Yes", onPress: () => console.log("Logout pressed") }
            ]
          )
        }
      >
        <Ionicons name="log-out-outline" size={24} color={COLORS.danger} />
        <Text style={styles.logoutText}>Sign Out</Text>
      </TouchableOpacity>
    </DrawerContentScrollView>
  );
};

const styles = StyleSheet.create({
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