import { useState, useEffect } from "react";
import { Text, View, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function HomeScreen({ navigation }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loadUser = async () => {
      const userData = await AsyncStorage.getItem("user");
      if (userData) setUser(JSON.parse(userData));
    };
    loadUser();
  }, []);

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          await AsyncStorage.multiRemove(["token", "user", "tempToken"]);
          navigation.reset({ index: 0, routes: [{ name: "Onboarding" }] });
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Welcome back,</Text>
          <Text style={styles.name}>{user?.fullName || "User"}</Text>
        </View>
        <TouchableOpacity onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={28} color="#EF4444" />
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Ionicons name="checkmark-done" size={32} color="#7C3AED" />
        <Text style={styles.cardTitle}>Your Todos</Text>
        <Text style={styles.cardSubtitle}>Start adding your tasks</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0F0F0F", paddingHorizontal: 20, paddingTop: 60 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 30 },
  greeting: { fontSize: 14, color: "#9CA3AF" },
  name: { fontSize: 24, fontWeight: "bold", color: "#FFFFFF" },
  card: {
    backgroundColor: "#1A1A2E",
    borderRadius: 16,
    padding: 30,
    alignItems: "center",
    gap: 10,
    borderWidth: 1,
    borderColor: "#2D2D44",
  },
  cardTitle: { fontSize: 20, fontWeight: "700", color: "#FFFFFF" },
  cardSubtitle: { fontSize: 14, color: "#9CA3AF" },
});
