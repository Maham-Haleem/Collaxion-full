import React, { useContext, useState, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { DashboardContext } from "../components/DashboardProvider";
import { COLORS } from "../constants/colors";
import { styles } from "../constants/styles";

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { internships, projects, mous, userProfile, fetchMous } = useContext(DashboardContext)!;
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [mouStats, setMouStats] = useState({
    active: 0,
    draft: 0,
    expiring: 0,
    expired: 0,
    total: 0
  });

  useFocusEffect(
    useCallback(() => {
      loadDashboardData();
    }, [])
  );

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const fetchedMous = await fetchMous();
      
      const activeCount = fetchedMous.filter((mou: any) => mou.category === 'active').length;
      const draftCount = fetchedMous.filter((mou: any) => mou.category === 'draft').length;
      const expiringCount = fetchedMous.filter((mou: any) => mou.category === 'expiring').length;
      const expiredCount = fetchedMous.filter((mou: any) => mou.category === 'expired').length;
      
      setMouStats({
        active: activeCount,
        draft: draftCount,
        expiring: expiringCount,
        expired: expiredCount,
        total: fetchedMous.length
      });
    } catch (error) {
      console.error("Error loading dashboard data:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadDashboardData();
  };

  if (loading && !refreshing) {
    return (
      <View style={styles.screenContainer}>
        <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
        <View style={styles.header}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TouchableOpacity onPress={() => navigation.openDrawer()}>
              <Image source={{ uri: userProfile.logo }} style={styles.headerAvatar} />
            </TouchableOpacity>
            <View style={{ marginLeft: 12 }}>
              <Text style={styles.greetingText}>Welcome back,</Text>
              <Text style={styles.headerTitle}>{userProfile.name}</Text>
            </View>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate("AIChatbot")} style={styles.aiFab}>
            <Ionicons name="sparkles" size={20} color={COLORS.white} />
          </TouchableOpacity>
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text>Loading Dashboard...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.screenContainer}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <View style={styles.header}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity onPress={() => navigation.openDrawer()}>
            <Image source={{ uri: userProfile.logo }} style={styles.headerAvatar} />
          </TouchableOpacity>
          <View style={{ marginLeft: 12 }}>
            <Text style={styles.greetingText}>Welcome back,</Text>
            <Text style={styles.headerTitle}>{userProfile.name}</Text>
          </View>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate("AIChatbot")} style={styles.aiFab}>
          <Ionicons name="sparkles" size={20} color={COLORS.white} />
        </TouchableOpacity>
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContent} 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[COLORS.primary]}
            tintColor={COLORS.primary}
          />
        }
      >
        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <TouchableOpacity 
            style={styles.statCard} 
            onPress={() => navigation.navigate("InternshipsMain")}
          >
            <Text style={styles.statNumber}>{internships.length}</Text>
            <Text style={styles.statLabel}>Internships</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.statCard} 
            onPress={() => navigation.navigate("ManageProjects")}
          >
            <Text style={styles.statNumber}>{projects.length}</Text>
            <Text style={styles.statLabel}>Projects</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.statCard} 
            onPress={() => navigation.navigate("MoUs")}
          >
            <Text style={styles.statNumber}>{mouStats.total}</Text>
            <Text style={styles.statLabel}>MoUs</Text>
          </TouchableOpacity>
        </View>

        {/* Quick Actions */}
        <Text style={styles.sectionHeader}>Quick Actions</Text>
        <View style={styles.actionGrid}>
          <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate("InternshipsMain")}>
            <View style={[styles.actionIcon, { backgroundColor: COLORS.accent }]}>
              <Ionicons name="briefcase" size={28} color={COLORS.primary} />
            </View>
            <Text style={styles.actionTitle}>Internships</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate("ManageProjects")}>
            <View style={[styles.actionIcon, { backgroundColor: COLORS.accent }]}>
              <Ionicons name="flask" size={28} color={COLORS.primary} />
            </View>
            <Text style={styles.actionTitle}>Projects</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate("MoUs")}>
            <View style={[styles.actionIcon, { backgroundColor: COLORS.accent }]}>
              <Ionicons name="document-text" size={28} color={COLORS.primary} />
            </View>
            <Text style={styles.actionTitle}>MoUs</Text>
          </TouchableOpacity>
        </View>

        {/* Recent MoUs */}
        {mous.length > 0 && (
          <View style={styles.recentSection}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionHeader}>Recent MoUs</Text>
              <TouchableOpacity onPress={() => navigation.navigate("MoUs")}>
                <Text style={styles.seeAllText}>See All</Text>
              </TouchableOpacity>
            </View>
            {mous.slice(0, 3).map((mou: any) => (
              <TouchableOpacity 
                key={mou._id || mou.id} 
                style={styles.recentMouCard}
                onPress={() => navigation.navigate('MoUDetail', { mou })}
              >
                <View style={styles.recentMouHeader}>
                  <View style={styles.recentMouLogos}>
                    <Image 
                      source={{ uri: mou.universityLogo }} 
                      style={styles.recentMouLogo} 
                    />
                    <Text style={styles.recentMouX}>×</Text>
                    <Image 
                      source={{ uri: mou.industryLogo }} 
                      style={styles.recentMouLogo} 
                    />
                  </View>
                  <View style={[
                    styles.recentMouStatus, 
                    { 
                      backgroundColor: mou.category === 'active' ? COLORS.success + '20' : 
                                      mou.category === 'draft' ? COLORS.warning + '20' : 
                                      mou.category === 'expiring' ? COLORS.warning + '20' : COLORS.danger + '20' 
                    }
                  ]}>
                    <Text style={[
                      styles.recentMouStatusText,
                      { 
                        color: mou.category === 'active' ? COLORS.success : 
                               mou.category === 'draft' ? COLORS.warning : 
                               mou.category === 'expiring' ? COLORS.warning : COLORS.danger
                      }
                    ]}>
                      {mou.status}
                    </Text>
                  </View>
                </View>
                <Text style={styles.recentMouTitle} numberOfLines={1}>{mou.title}</Text>
                <Text style={styles.recentMouUni}>{mou.university}</Text>
                <View style={styles.recentMouFooter}>
                  <Text style={styles.recentMouDate}>Ends: {mou.endDate || "N/A"}</Text>
                  <Ionicons name="chevron-forward" size={16} color={COLORS.textLight} />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
};