import React, { useContext, useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { DashboardContext } from "../components/DashboardProvider";
import { Header } from "../components/Header";
import { COLORS } from "../constants/colors";
import { styles } from "../constants/styles";

export const MoUScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const [activeTab, setActiveTab] = useState<'active' | 'draft' | 'expired' | 'expiring'>('active');
  const { mous, fetchMous, deleteMou } = useContext(DashboardContext)!;
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [totalMous, setTotalMous] = useState(0);

  useFocusEffect(
    useCallback(() => {
      loadMoUs();
    }, [])
  );

  const loadMoUs = async () => {
    try {
      setLoading(true);
      const fetchedMous = await fetchMous();
      setTotalMous(fetchedMous.length);
    } catch (error) {
      console.error("Error loading MoUs:", error);
      Alert.alert("Error", "Failed to load MoUs");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadMoUs();
  };

  const handleDeleteMou = async (mouId: string) => {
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
            const success = await deleteMou(mouId);
            setLoading(false);
            
            if (success) {
              Alert.alert('Success', 'MoU deleted successfully!');
              loadMoUs();
            } else {
              Alert.alert('Error', 'Failed to delete MoU');
            }
          }
        }
      ]
    );
  };

  const filteredMous = mous.filter(mou => {
    if (activeTab === 'active') return mou.category === 'active';
    if (activeTab === 'draft') return mou.category === 'draft';
    if (activeTab === 'expired') return mou.category === 'expired';
    if (activeTab === 'expiring') return mou.category === 'expiring';
    return true;
  });

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active': return COLORS.success;
      case 'draft': return COLORS.warning;
      case 'expired': return COLORS.danger;
      case 'expiring': return COLORS.warning;
      default: return COLORS.textLight;
    }
  };

  const getStatusCount = (category: string) => {
    return mous.filter(mou => mou.category === category).length;
  };

  if (loading && !refreshing) {
    return (
      <View style={styles.screenContainer}>
        <Header title="MoU Management" back={true} />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text>Loading MoUs...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.screenContainer}>
      <Header title="MoU Management" back={true} />
     
      {/* Stats Summary */}
      <View style={styles.statsSummary}>
        <View style={styles.totalMouCard}>
          <Text style={styles.totalMouNumber}>{totalMous}</Text>
          <Text style={styles.totalMouLabel}>Total MoUs</Text>
        </View>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'active' && styles.activeTab]}
          onPress={() => setActiveTab('active')}
        >
          <Text style={[styles.tabText, activeTab === 'active' && styles.activeTabText]}>
            Active ({getStatusCount('active')})
          </Text>
        </TouchableOpacity>
       
        <TouchableOpacity
          style={[styles.tab, activeTab === 'draft' && styles.activeTab]}
          onPress={() => setActiveTab('draft')}
        >
          <Text style={[styles.tabText, activeTab === 'draft' && styles.activeTabText]}>
            Draft ({getStatusCount('draft')})
          </Text>
        </TouchableOpacity>
       
        <TouchableOpacity
          style={[styles.tab, activeTab === 'expiring' && styles.activeTab]}
          onPress={() => setActiveTab('expiring')}
        >
          <Text style={[styles.tabText, activeTab === 'expiring' && styles.activeTabText]}>
            Expiring ({getStatusCount('expiring')})
          </Text>
        </TouchableOpacity>
       
        <TouchableOpacity
          style={[styles.tab, activeTab === 'expired' && styles.activeTab]}
          onPress={() => setActiveTab('expired')}
        >
          <Text style={[styles.tabText, activeTab === 'expired' && styles.activeTabText]}>
            Expired ({getStatusCount('expired')})
          </Text>
        </TouchableOpacity>
      </View>

      {/* Create Button */}
      <View style={{ padding: 16, paddingBottom: 0 }}>
        <TouchableOpacity
          style={styles.createButton}
          onPress={() => navigation.navigate('CreateMoU')}
        >
          <Ionicons name="add-circle" size={22} color={COLORS.white} />
          <Text style={styles.createButtonText}>Create New MoU</Text>
        </TouchableOpacity>
      </View>

      {/* MoU List */}
      <FlatList
        data={filteredMous}
        keyExtractor={item => item._id || item.id.toString()}
        contentContainerStyle={{ padding: 16 }}
        refreshing={refreshing}
        onRefresh={onRefresh}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.mouCard}
            onPress={() => navigation.navigate('MoUDetail', { mou: item })}
          >
            {/* Header with Logos */}
            <View style={styles.mouCardHeader}>
              <View style={styles.mouLogoRow}>
                <Image source={{ uri: item.universityLogo }} style={styles.mouSmallLogo2} />
                <Text style={styles.mouVersus}>×</Text>
                <Image source={{ uri: item.industryLogo }} style={styles.mouSmallLogo} />
              </View>
             
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) + '20' }]}>
                <View style={[styles.statusDot, { backgroundColor: getStatusColor(item.status) }]} />
                <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>{item.status}</Text>
              </View>
            </View>

            {/* Content */}
            <Text style={styles.mouCardNumber}>{item.mouNumber}</Text>
            <Text style={styles.mouCardTitle}>{item.title}</Text>
           
            <View style={styles.mouCardInfo}>
              <View style={styles.mouCardInfoItem}>
                <Ionicons name="business" size={14} color={COLORS.primary} />
                <Text style={styles.mouCardInfoText}>{item.university}</Text>
              </View>
              <View style={styles.mouCardInfoItem}>
                <Ionicons name="location" size={14} color={COLORS.primary} />
                <Text style={styles.mouCardInfoText}>{item.department || item.dept}</Text>
              </View>
            </View>

            {/* Footer */}
            <View style={styles.mouCardFooter}>
              <View style={styles.mouCardDates}>
                <Text style={styles.mouCardDateLabel}>Start: {item.startDate}</Text>
                <Text style={styles.mouCardDateLabel}>End: {item.endDate}</Text>
              </View>
             
              <View style={styles.mouCardActions}>
                <TouchableOpacity
                  style={styles.deleteBtn}
                  onPress={() => handleDeleteMou(item._id || item.id)}
                >
                  <Ionicons name="trash" size={16} color={COLORS.danger} />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.viewDetailsBtn}
                  onPress={() => navigation.navigate('MoUDetail', { mou: item })}
                >
                  <Text style={styles.viewDetailsText}>View Details</Text>
                  <Ionicons name="chevron-forward" size={16} color={COLORS.primary} />
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="document-text" size={60} color={COLORS.border} />
            <Text style={styles.emptyStateText}>No {activeTab} MoUs found</Text>
            <Text style={styles.emptyStateSubtext}>
              {activeTab === 'active'
                ? "Active MoUs will appear here"
                : activeTab === 'draft'
                ? "Create a new MoU draft to get started"
                : activeTab === 'expiring'
                ? "MoUs expiring within 30 days will appear here"
                : "Expired MoUs will appear here"}
            </Text>
          </View>
        }
      />
    </View>
  );
};