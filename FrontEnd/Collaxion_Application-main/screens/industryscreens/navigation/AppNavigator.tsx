import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { Ionicons } from "@expo/vector-icons";
import { DashboardProvider } from "../components/DashboardProvider";
import { CustomDrawer } from "../components/CustomDrawer";
import { HomeScreen } from "../screens/HomeScreen";
import { MoUScreen } from "../screens/MoUScreen";
import { MoUDetailScreen } from "../screens/MoUDetailScreen";
import { CreateMoUScreen } from "../screens/CreateMoUScreen";
import { ProfileScreen } from "../screens/ProfileScreen";
import { InternshipsMainScreen } from "../screens/InternshipsMainScreen";
import { PostNewInternshipScreen } from "../screens/PostNewInternshipScreen";
import { ManageProjects } from "../screens/ManageProjects";
import { PostNewProjectScreen } from "../screens/PostNewProjectScreen";
import { MessagesScreen } from "../screens/MessagesScreen";
import { ChatScreen } from "../screens/ChatScreen";
import { AIChatbotScreen } from "../screens/AIChatbotScreen";

const Drawer = createDrawerNavigator();

const AppNavigator: React.FC = () => {
  return (
    <DashboardProvider>
      <Drawer.Navigator
        drawerContent={props => <CustomDrawer {...props} />}
        screenOptions={{
          headerShown: false,
          drawerActiveTintColor: "#193648",
          drawerLabelStyle: { fontSize: 15, marginLeft: -3 },
          drawerStyle: { width: 280 },
        }}
      >
        <Drawer.Screen
          name="Dashboard"
          component={HomeScreen}
          options={{
            drawerIcon: ({ color }) => (
              <Ionicons name="grid-outline" size={22} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="InternshipsMain"
          component={InternshipsMainScreen}
          options={{
            title: 'Internships',
            drawerIcon: ({ color }) => (
              <Ionicons name="briefcase-outline" size={22} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="ManageProjects"
          component={ManageProjects}
          options={{
            title: 'Projects',
            drawerIcon: ({ color }) => (
              <Ionicons name="flask-outline" size={22} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="MoUs"
          component={MoUScreen}
          options={{
            title: 'MoUs',
            drawerIcon: ({ color }) => (
              <Ionicons name="document-text-outline" size={22} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="MessagesMain"
          component={MessagesScreen}
          options={{
            title: 'Messages',
            drawerIcon: ({ color }) => (
              <Ionicons name="chatbubbles-outline" size={22} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="Profile"
          component={ProfileScreen}
          options={{
            drawerIcon: ({ color }) => (
              <Ionicons name="person-outline" size={22} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="AIChatbot"
          component={AIChatbotScreen}
          options={{
            title: 'CXbot Assistant',
            drawerIcon: ({ color }) => (
              <Ionicons name="sparkles-outline" size={22} color={color} />
            ),
          }}
        />

        {/* Hidden Screens */}
        <Drawer.Screen
          name="CreateMoU"
          component={CreateMoUScreen}
          options={{ drawerItemStyle: { display: 'none' } }}
        />
        <Drawer.Screen
          name="MoUDetail"
          component={MoUDetailScreen}
          options={{ drawerItemStyle: { display: 'none' } }}
        />
        <Drawer.Screen
          name="PostNewInternship"
          component={PostNewInternshipScreen}
          options={{ drawerItemStyle: { display: 'none' } }}
        />
        <Drawer.Screen
          name="PostNewProject"
          component={PostNewProjectScreen}
          options={{ drawerItemStyle: { display: 'none' } }}
        />
        <Drawer.Screen
          name="ChatScreen"
          component={ChatScreen}
          options={{ drawerItemStyle: { display: 'none' } }}
        />
      </Drawer.Navigator>
    </DashboardProvider>
  );
};

export default AppNavigator;