import React, { useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Platform,
} from "react-native";

const ChoosePlanScreen = ({ onSelectPlan, onSelectFree }) => {
  const freeFeatures = useMemo(
    () => ["Basic lessons", "Limited practice", "Ads supported"],
    []
  );

  const proFeatures = useMemo(
    () => ["All languages unlocked", "No ads", "Full practice + editor"],
    []
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.kicker}>CODEBYTE</Text>
          <Text style={styles.title}>Choose your plan</Text>
          <Text style={styles.subtitle}>
            Start free or unlock premium to access everything.
          </Text>
        </View>

        {/* Cards */}
        <View style={styles.cards}>
          {/* Free Card */}
          <TouchableOpacity
            activeOpacity={0.92}
            style={styles.freeCard}
            onPress={onSelectFree}
          >
            <View style={styles.cardTopRow}>
              <View style={styles.freeBadge}>
                <Text style={styles.freeBadgeText}>FREE</Text>
              </View>
              <Text style={styles.cardHint}>Good for trying</Text>
            </View>

            <Text style={styles.cardTitle}>Free Plan</Text>

            <View style={styles.priceRow}>
              <Text style={styles.priceCurrency}>₹</Text>
              <Text style={styles.priceValue}>0</Text>
              <Text style={styles.priceUnit}>/month</Text>
            </View>

            <View style={styles.chipsRow}>
              {freeFeatures.map((f) => (
                <Chip key={f} text={f} variant="neutral" />
              ))}
            </View>

            <View style={styles.ctaRow}>
              <View style={styles.ghostBtn}>
                <Text style={styles.ghostBtnText}>Start Free</Text>
              </View>
            </View>
          </TouchableOpacity>

          {/* Premium Card */}
          <TouchableOpacity
            activeOpacity={0.92}
            style={styles.proCard}
            onPress={onSelectPlan}
          >
            {/* “Gradient” feel (no library) */}
            <View style={styles.proGlow1} />
            <View style={styles.proGlow2} />

            <View style={styles.cardTopRow}>
              <View style={styles.proBadge}>
                <Text style={styles.proBadgeText}>PREMIUM</Text>
              </View>
              <Text style={styles.proTag}>Most value</Text>
            </View>

            <Text style={[styles.cardTitle, styles.proTitle]}>Subscription</Text>

            <View style={styles.priceRow}>
              <Text style={[styles.priceCurrency, styles.proText]}>₹</Text>
              <Text style={[styles.priceValue, styles.proText]}>25</Text>
              <Text style={[styles.priceUnit, styles.proMuted]}>/month</Text>
            </View>

            <View style={styles.chipsRow}>
              {proFeatures.map((f) => (
                <Chip key={f} text={f} variant="pro" />
              ))}
            </View>

            <View style={styles.ctaRow}>
              <TouchableOpacity
                activeOpacity={0.9}
                style={styles.proBtn}
                onPress={onSelectPlan}
              >
                <Text style={styles.proBtnText}>Continue</Text>
                <Text style={styles.proBtnSub}>Unlock all features</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>
          You can change your plan anytime. No commitment.
        </Text>
      </View>
    </SafeAreaView>
  );
};

function Chip({ text, variant = "neutral" }) {
  const isPro = variant === "pro";
  return (
    <View style={[styles.chip, isPro ? styles.chipPro : styles.chipNeutral]}>
      <Text style={[styles.chipText, isPro ? styles.chipTextPro : styles.chipTextNeutral]}>
        ✓ {text}
      </Text>
    </View>
  );
}

const PRIMARY = "#0B8F8A"; // teal
const BLUE = "#1E64F0";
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
    paddingTop: 16,
    paddingBottom: 14,
    backgroundColor: BG,
  },

  header: {
    alignItems: "center",
    marginBottom: 14,
  },
  kicker: {
    fontSize: 11,
    fontWeight: "900",
    letterSpacing: 2,
    color: PRIMARY,
    marginBottom: 6,
  },
  title: {
    fontSize: 24,
    fontWeight: "900",
    color: TEXT,
  },
  subtitle: {
    marginTop: 6,
    fontSize: 12.5,
    fontWeight: "700",
    color: MUTED,
    textAlign: "center",
    lineHeight: 18,
  },

  cards: {
    gap: 14,
    marginTop: 10,
    flex: 1,
    justifyContent: "center",
  },

  // Shared Card pieces
  cardTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cardHint: {
    fontSize: 12,
    fontWeight: "800",
    color: MUTED,
  },
  cardTitle: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: "900",
    color: TEXT,
  },

  priceRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginTop: 10,
  },
  priceCurrency: {
    fontSize: 14,
    fontWeight: "900",
    color: BLUE,
    marginBottom: 6,
    marginRight: 2,
  },
  priceValue: {
    fontSize: 34,
    fontWeight: "900",
    color: BLUE,
    lineHeight: 36,
  },
  priceUnit: {
    fontSize: 12.5,
    fontWeight: "800",
    color: MUTED,
    marginLeft: 6,
    marginBottom: 6,
  },

  chipsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 12,
  },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
  },
  chipNeutral: {
    backgroundColor: "#F7FFFE",
    borderColor: BORDER,
  },
  chipPro: {
    backgroundColor: "rgba(255,255,255,0.14)",
    borderColor: "rgba(255,255,255,0.22)",
  },
  chipText: {
    fontSize: 11.5,
    fontWeight: "900",
  },
  chipTextNeutral: {
    color: PRIMARY,
  },
  chipTextPro: {
    color: "#FFFFFF",
  },

  ctaRow: { marginTop: 14 },

  // FREE Card
  freeCard: {
    backgroundColor: CARD,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: BORDER,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: Platform.OS === "android" ? 0.14 : 0.07,
    shadowRadius: 14,
    elevation: 5,
  },
  freeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: "rgba(11,143,138,0.10)",
    borderWidth: 1,
    borderColor: "rgba(11,143,138,0.18)",
  },
  freeBadgeText: {
    fontSize: 11,
    fontWeight: "900",
    color: PRIMARY,
    letterSpacing: 1,
  },
  ghostBtn: {
    height: 46,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(30,100,240,0.08)",
    borderWidth: 1,
    borderColor: "rgba(30,100,240,0.16)",
  },
  ghostBtnText: {
    fontSize: 14,
    fontWeight: "900",
    color: BLUE,
  },

  // PRO Card
  proCard: {
    position: "relative",
    overflow: "hidden",
    borderRadius: 18,
    padding: 16,
    backgroundColor: "#0B2A3A",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    shadowColor: "#0B2A3A",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: Platform.OS === "android" ? 0.22 : 0.10,
    shadowRadius: 16,
    elevation: 7,
  },
  proGlow1: {
    position: "absolute",
    top: -80,
    left: -60,
    width: 220,
    height: 220,
    borderRadius: 999,
    backgroundColor: "rgba(11,143,138,0.45)",
  },
  proGlow2: {
    position: "absolute",
    bottom: -90,
    right: -70,
    width: 240,
    height: 240,
    borderRadius: 999,
    backgroundColor: "rgba(30,100,240,0.40)",
  },
  proBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.16)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  proBadgeText: {
    fontSize: 11,
    fontWeight: "900",
    color: "#fff",
    letterSpacing: 1,
  },
  proTag: {
    fontSize: 12,
    fontWeight: "900",
    color: "rgba(255,255,255,0.85)",
  },
  proTitle: { color: "#fff" },
  proText: { color: "#fff" },
  proMuted: { color: "rgba(255,255,255,0.82)" },

  proBtn: {
    height: 52,
    borderRadius: 14,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  proBtnText: {
    fontSize: 14,
    fontWeight: "900",
    color: "#0B2A3A",
  },
  proBtnSub: {
    marginTop: 2,
    fontSize: 11.5,
    fontWeight: "800",
    color: "rgba(11,42,58,0.70)",
  },

  footer: {
    textAlign: "center",
    fontSize: 11.5,
    color: "#7A8B8A",
    fontWeight: "700",
    marginTop: 10,
    lineHeight: 16,
  },
});

export default ChoosePlanScreen;