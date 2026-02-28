import { useState, useEffect, useRef } from "react";
import { Text, View, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, KeyboardAvoidingView, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import API from "../utils/api";

export default function SignupScreen({ navigation }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (emailSent) {
      intervalRef.current = setInterval(async () => {
        try {
          const { data } = await API.get(`/auth/check-verified?email=${email}`);
          if (data.verified) {
            clearInterval(intervalRef.current);
            navigation.replace("Login");
          }
        } catch {}
      }, 3000);
    }
    return () => clearInterval(intervalRef.current);
  }, [emailSent]);

  const handleSignup = async () => {
    if (!fullName || !email || !password) {
      return Alert.alert("Error", "All fields are required");
    }

    setLoading(true);
    try {
      await API.post("/auth/signup", { fullName, email, password });
      setEmailSent(true);
    } catch (error) {
      Alert.alert("Error", error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (emailSent) {
    return (
      <View style={styles.verifyContainer}>
        <View style={styles.iconCircle}>
          <Ionicons name="mail" size={48} color="#7C3AED" />
        </View>
        <Text style={styles.verifyTitle}>Verify Your Email</Text>
        <Text style={styles.verifySubtitle}>
          We've sent a verification link to{"\n"}
          <Text style={styles.emailHighlight}>{email}</Text>
        </Text>
        <Text style={styles.verifyHint}>Open your email and click the verification link. You'll be redirected automatically.</Text>

        <ActivityIndicator color="#7C3AED" size="large" style={{ marginTop: 20 }} />

        <TouchableOpacity onPress={() => { clearInterval(intervalRef.current); setEmailSent(false); }}>
          <Text style={styles.changeEmail}>Wrong email? Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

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

          <Text style={styles.heading}>Create Account</Text>
          <Text style={styles.subtitle}>Sign up to get started</Text>

          <TextInput style={styles.input} placeholder="Full Name" placeholderTextColor="#6B7280" value={fullName} onChangeText={setFullName} />
          <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#6B7280" keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} />
          <TextInput style={styles.input} placeholder="Password" placeholderTextColor="#6B7280" secureTextEntry value={password} onChangeText={setPassword} />

          <TouchableOpacity style={styles.button} onPress={handleSignup} disabled={loading}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Sign Up</Text>}
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.replace("Login")}>
            <Text style={styles.footerText}>
              Already have an account? <Text style={styles.footerLink}>Log In</Text>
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
  footerText: { color: "#9CA3AF", fontSize: 14, textAlign: "center", marginTop: 10 },
  footerLink: { color: "#7C3AED", fontWeight: "600" },
  verifyContainer: { flex: 1, backgroundColor: "#0F0F0F", paddingHorizontal: 30, justifyContent: "center", alignItems: "center", gap: 16 },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#1A1A2E",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  verifyTitle: { fontSize: 28, fontWeight: "bold", color: "#FFFFFF" },
  verifySubtitle: { fontSize: 15, color: "#9CA3AF", textAlign: "center", lineHeight: 22 },
  emailHighlight: { color: "#7C3AED", fontWeight: "600" },
  verifyHint: { fontSize: 13, color: "#6B7280", textAlign: "center", lineHeight: 20, paddingHorizontal: 10 },
  changeEmail: { color: "#7C3AED", fontSize: 14, fontWeight: "600", marginTop: 10 },
});
