import { useState } from "react";
import { Text, View, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, KeyboardAvoidingView, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import API from "../utils/api";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      return Alert.alert("Error", "All fields are required");
    }

    setLoading(true);
    try {
      const { data } = await API.post("/auth/login", { email, password });
      await AsyncStorage.setItem("tempToken", data.tempToken);
      navigation.navigate("OTP", { email });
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

          <Text style={styles.heading}>Welcome Back</Text>
          <Text style={styles.subtitle}>Log in to your account</Text>

          <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#6B7280" keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} />
          <TextInput style={styles.input} placeholder="Password" placeholderTextColor="#6B7280" secureTextEntry value={password} onChangeText={setPassword} />

          <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={loading}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Log In</Text>}
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate("ForgotPassword")}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.replace("Signup")}>
            <Text style={styles.footerText}>
              Don't have an account? <Text style={styles.footerLink}>Sign Up</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  inner: { flex: 1, backgroundColor: "#0F0F0F", paddingHorizontal: 30, justifyContent: "center", gap: 14, paddingTop: 60, paddingBottom: 40 },
  backBtn: { position: "absolute", top: 50, left: 20, padding: 8, zIndex: 1 },
  heading: { fontSize: 28, fontWeight: "bold", color: "#FFFFFF" },
  subtitle: { fontSize: 15, color: "#9CA3AF", marginBottom: 10 },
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
  forgotText: { color: "#7C3AED", fontSize: 14, textAlign: "right", fontWeight: "600" },
  footerText: { color: "#9CA3AF", fontSize: 14, textAlign: "center", marginTop: 10 },
  footerLink: { color: "#7C3AED", fontWeight: "600" },
});
