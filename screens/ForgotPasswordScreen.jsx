import { useState } from "react";
import { Text, View, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, KeyboardAvoidingView, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import API from "../utils/api";

export default function ForgotPasswordScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendOTP = async () => {
    if (!email) {
      return Alert.alert("Error", "Please enter your email");
    }

    setLoading(true);
    try {
      const { data } = await API.post("/auth/forgot-password", { email });
      await AsyncStorage.setItem("tempToken", data.tempToken);
      navigation.navigate("ResetOTP", { email });
    } catch (error) {
      Alert.alert("Error", error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: "#0F0F0F" }} behavior="padding">
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        bounces={false}
      >
        <View style={styles.inner}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>

          <View style={styles.iconCircle}>
            <Ionicons name="lock-open" size={40} color="#7C3AED" />
          </View>

          <Text style={styles.heading}>Forgot Password</Text>
          <Text style={styles.subtitle}>Enter your email to receive a reset code</Text>

          <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#6B7280" keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} />

          <TouchableOpacity style={styles.button} onPress={handleSendOTP} disabled={loading}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Send OTP</Text>}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  inner: { flex: 1, backgroundColor: "#0F0F0F", paddingHorizontal: 30, justifyContent: "center", gap: 14, paddingTop: 60, paddingBottom: 40 },
  backBtn: { position: "absolute", top: 50, left: 20, padding: 8, zIndex: 1 },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#1A1A2E",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: 10,
  },
  heading: { fontSize: 28, fontWeight: "bold", color: "#FFFFFF", textAlign: "center" },
  subtitle: { fontSize: 14, color: "#9CA3AF", textAlign: "center", marginBottom: 10 },
  input: {
    backgroundColor: "#1A1A2E",
    borderRadius: 10,
    padding: 15,
    fontSize: 15,
    color: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#2D2D44",
  },
  button: { backgroundColor: "#7C3AED", paddingVertical: 16, borderRadius: 12, alignItems: "center", marginTop: 6 },
  btnText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
});
