import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { COLORS } from "../constants/colors";

interface HeaderProps {
  title: string;
  back?: boolean;
  actionIcon?: string;
  onAction?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  title, 
  back = false, 
  actionIcon, 
  onAction 
}) => {
  const navigation = useNavigation<any>();
  
  return (
    <View style={styles.header}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <TouchableOpacity 
          onPress={() => back ? navigation.goBack() : navigation.openDrawer()} 
          style={styles.headerBtn}
        >
          <Ionicons 
            name={back ? "arrow-back" : "menu"} 
            size={26} 
            color={COLORS.primary} 
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{title}</Text>
      </View>
      {actionIcon && (
        <TouchableOpacity onPress={onAction} style={styles.headerBtn}>
          <Ionicons name={actionIcon} size={24} color={COLORS.primary} />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: COLORS.white,
    paddingTop: 50,
    paddingBottom: 16,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primary,
    marginLeft: 12,
  },
  headerBtn: {
    padding: 4,
  },
});