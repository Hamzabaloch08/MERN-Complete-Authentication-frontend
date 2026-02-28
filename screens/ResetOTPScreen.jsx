import { useState } from "react";
import { Text, View, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import API from "../utils/api";

export default function ResetOTPScreen({ navigation, route }) {
  const { email } = route.params;
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    if (!otp || otp.length < 6) {
      return Alert.alert("Error", "Please enter the 6-digit OTP");
    }

    setLoading(true);
    try {
      const tempToken = await AsyncStorage.getItem("tempToken");

      const { data } = await API.post("/auth/verify-reset-otp", { otp, tempToken });

      await AsyncStorage.removeItem("tempToken");
      await AsyncStorage.setItem("resetToken", data.resetToken);

      navigation.replace("ResetPassword", { email });
    } catch (error) {
      Alert.alert("Error", error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: "#0F0F0F" }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        bounces={false}
      >
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>

        <View style={styles.iconCircle}>
          <Ionicons name="key" size={40} color="#7C3AED" />
        </View>

        <Text style={styles.heading}>Verify OTP</Text>
        <Text style={styles.subtitle}>Enter the 6-digit code sent to {email}</Text>

        <TextInput
          style={styles.otpInput}
          placeholder="000000"
          placeholderTextColor="#6B7280"
          keyboardType="number-pad"
          maxLength={6}
          value={otp}
          onChangeText={setOtp}
          textAlign="center"
        />

        <TouchableOpacity style={styles.button} onPress={handleVerify} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Verify OTP</Text>}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  scrollContent: { flexGrow: 1, backgroundColor: "#0F0F0F", paddingHorizontal: 30, justifyContent: "center", gap: 14, paddingTop: 60, paddingBottom: 40 },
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
  otpInput: {
    backgroundColor: "#1A1A2E",
    borderRadius: 10,
    padding: 18,
    fontSize: 28,
    color: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#2D2D44",
    letterSpacing: 12,
    fontWeight: "700",
  },
  button: { backgroundColor: "#7C3AED", paddingVertical: 16, borderRadius: 12, alignItems: "center", marginTop: 6 },
  btnText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
});
