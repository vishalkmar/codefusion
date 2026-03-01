import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  Platform,
} from "react-native";

const SubscriptionScreen = ({ onPaymentComplete, onBack }) => {
  const [selectedPlan, setSelectedPlan] = useState("monthly");

  const monthlyPrice = 25;
  const monthlyInYearly = 20;

  const yearlyTotal = monthlyInYearly * 12;
  const yearlySavings = monthlyPrice * 12 - yearlyTotal;

  const total = selectedPlan === "monthly" ? monthlyPrice : yearlyTotal;

  const headline = useMemo(() => {
    return selectedPlan === "monthly"
      ? { title: "Monthly", sub: "Cancel anytime" }
      : { title: "Yearly", sub: `Save ₹${yearlySavings} / year` };
  }, [selectedPlan, yearlySavings]);

  const handlePayNow = () => {
    Alert.alert("Processing Payment", "Payment processing...");
    onPaymentComplete?.();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* Top Bar */}
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.backBtn} onPress={onBack} activeOpacity={0.8}>
            <Text style={styles.backText}>←</Text>
            <Text style={styles.backText2}>Back</Text>
          </TouchableOpacity>

          <View style={{ flex: 1 }} />
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Premium</Text>
          </View>
        </View>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Choose a plan</Text>
          <Text style={styles.subtitle}>Unlock all languages, practice and editor</Text>
        </View>

        {/* Toggle Pills */}
        <View style={styles.pills}>
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => setSelectedPlan("monthly")}
            style={[styles.pill, selectedPlan === "monthly" && styles.pillActive]}
          >
            <Text style={[styles.pillText, selectedPlan === "monthly" && styles.pillTextActive]}>
              Monthly
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => setSelectedPlan("yearly")}
            style={[styles.pill, selectedPlan === "yearly" && styles.pillActive]}
          >
            <Text style={[styles.pillText, selectedPlan === "yearly" && styles.pillTextActive]}>
              Yearly
            </Text>
          </TouchableOpacity>
        </View>

        {/* Plan Card (single compact card) */}
        <View style={styles.planCard}>
          <View style={styles.planRow}>
            <View>
              <Text style={styles.planTitle}>{headline.title} Plan</Text>
              <Text style={styles.planSub}>{headline.sub}</Text>
            </View>

            <View style={styles.priceBox}>
              <Text style={styles.priceMain}>₹{total}</Text>
              <Text style={styles.priceSub}>{selectedPlan === "monthly" ? "/month" : "/year"}</Text>
            </View>
          </View>

          {/* Extra info row */}
          <View style={styles.infoRow}>
            <View style={styles.infoBlock}>
              <Text style={styles.infoLabel}>Billing</Text>
              <Text style={styles.infoValue}>
                {selectedPlan === "monthly" ? "Monthly" : "Yearly"}
              </Text>
            </View>

            <View style={styles.infoDivider} />

            <View style={styles.infoBlock}>
              <Text style={styles.infoLabel}>Effective / month</Text>
              <Text style={styles.infoValue}>
                ₹{selectedPlan === "monthly" ? monthlyPrice : monthlyInYearly}
              </Text>
            </View>

            <View style={styles.infoDivider} />

            <View style={styles.infoBlock}>
              <Text style={styles.infoLabel}>Access</Text>
              <Text style={styles.infoValue}>All features</Text>
            </View>
          </View>

          {/* Feature chips */}
          <View style={styles.chips}>
            <Chip text="All languages" />
            <Chip text="Practice sets" />
            <Chip text="Code editor" />
            <Chip text="Progress tracking" />
            <Chip text="No ads" />
          </View>
        </View>

        {/* Bottom Sticky Summary */}
        <View style={styles.bottomBar}>
          <View style={styles.totalWrap}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>₹{total}</Text>
          </View>

          <TouchableOpacity
            style={styles.payBtn}
            onPress={handlePayNow}
            activeOpacity={0.9}
          >
            <Text style={styles.payText}>Pay Now</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.disclaimer}>
          By proceeding, you agree to our Terms of Service and Privacy Policy.
        </Text>
      </View>
    </SafeAreaView>
  );
};

const Chip = ({ text }) => (
  <View style={styles.chip}>
    <Text style={styles.chipText}>✓ {text}</Text>
  </View>
);

const PRIMARY = "#0B8F8A"; // teal vibe (match your app palette)
const BG = "#F2FBFA";
const CARD = "#FFFFFF";
const TEXT = "#0E1B1A";
const MUTED = "#5B6B6A";
const BORDER = "#D9EFED";

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },

  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 12,
    backgroundColor: BG,
  },

  topBar: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 12,
    backgroundColor: "rgba(11,143,138,0.08)",
    borderWidth: 1,
    borderColor: "rgba(11,143,138,0.18)",
  },
  backText: { color: PRIMARY, fontSize: 16, fontWeight: "800", marginRight: 6 },
  backText2: { color: PRIMARY, fontSize: 13, fontWeight: "700" },

  badge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: PRIMARY,
  },
  badgeText: { color: "#fff", fontSize: 12, fontWeight: "800" },

  header: { marginBottom: 12 },
  title: { fontSize: 22, fontWeight: "900", color: TEXT },
  subtitle: { marginTop: 4, fontSize: 12.5, color: MUTED, fontWeight: "600" },

  pills: {
    flexDirection: "row",
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 16,
    padding: 4,
    marginBottom: 12,
  },
  pill: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: "center",
  },
  pillActive: {
    backgroundColor: PRIMARY,
  },
  pillText: { color: MUTED, fontWeight: "800", fontSize: 13 },
  pillTextActive: { color: "#fff" },

  planCard: {
    backgroundColor: CARD,
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: BORDER,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: Platform.OS === "android" ? 0.18 : 0.08,
    shadowRadius: 14,
    elevation: 6,
  },

  planRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  planTitle: { fontSize: 16.5, fontWeight: "900", color: TEXT },
  planSub: { marginTop: 3, fontSize: 12, color: MUTED, fontWeight: "600" },

  priceBox: {
    alignItems: "flex-end",
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 14,
    backgroundColor: "rgba(11,143,138,0.10)",
    borderWidth: 1,
    borderColor: "rgba(11,143,138,0.18)",
  },
  priceMain: { fontSize: 18, fontWeight: "900", color: PRIMARY },
  priceSub: { marginTop: 2, fontSize: 11, fontWeight: "700", color: MUTED },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 14,
    backgroundColor: "#F7FFFE",
    borderWidth: 1,
    borderColor: BORDER,
    paddingVertical: 10,
    paddingHorizontal: 10,
    marginBottom: 12,
  },
  infoBlock: { flex: 1, alignItems: "center" },
  infoLabel: { fontSize: 10.5, color: MUTED, fontWeight: "700" },
  infoValue: { marginTop: 4, fontSize: 12.5, color: TEXT, fontWeight: "900" },
  infoDivider: { width: 1, height: 30, backgroundColor: BORDER },

  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: "rgba(11,143,138,0.08)",
    borderWidth: 1,
    borderColor: "rgba(11,143,138,0.18)",
  },
  chipText: { fontSize: 11.5, fontWeight: "800", color: PRIMARY },

  bottomBar: {
    marginTop: 14,
    backgroundColor: CARD,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: BORDER,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  totalWrap: { gap: 2 },
  totalLabel: { fontSize: 11.5, color: MUTED, fontWeight: "700" },
  totalValue: { fontSize: 18, color: TEXT, fontWeight: "900" },

  payBtn: {
    backgroundColor: PRIMARY,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 14,
    shadowColor: PRIMARY,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 5,
  },
  payText: { color: "#fff", fontSize: 14, fontWeight: "900" },

  disclaimer: {
    marginTop: 10,
    fontSize: 10.5,
    color: "#7A8B8A",
    textAlign: "center",
    fontWeight: "600",
    lineHeight: 15,
  },
});

export default SubscriptionScreen;