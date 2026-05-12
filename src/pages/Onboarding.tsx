import ThemeToggleIcon from "@/components/ThemeToggleIcon";
import Todo from "@/types/todo.type";
import { LinearGradient } from "expo-linear-gradient";
import { ArrowRight } from "lucide-react-native";
import React from "react";
import {
  Animated,
  Dimensions,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

const { width, height } = Dimensions.get("window");

const CheckIcon = ({ color }: { color: string }) => (
  <View
    style={{
      width: 18,
      height: 18,
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <View
      style={{
        width: 10,
        height: 5,
        borderLeftWidth: 2.5,
        borderBottomWidth: 2.5,
        borderColor: color,
        transform: [{ rotate: "-45deg" }, { translateY: -1 }],
      }}
    />
  </View>
);

const FloatingBubble = ({
  style,
  text,
  delay,
}: {
  style: any;
  text: string;
  delay: number;
}) => {
  const translateY = React.useRef(new Animated.Value(6)).current;
  const opacity = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.sequence([
      Animated.delay(delay),
      Animated.parallel([
        Animated.spring(translateY, {
          toValue: 0,
          useNativeDriver: true,
          tension: 60,
          friction: 10,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
      ]),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.delay(delay + 500),
        Animated.timing(translateY, {
          toValue: -6,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);

  return (
    <Animated.View style={[style, { opacity, transform: [{ translateY }] }]}>
      <Text style={{ fontSize: 13, fontWeight: "700", color: "#fff" }}>
        {text}
      </Text>
    </Animated.View>
  );
};

const Onboarding = ({
  currentPage,
  setCurrentPage,
  storage,
  setStorage,
  theme,
  themeMode,
  setThemeMode,
}: {
  currentPage: "onboarding" | "viewTodo" | "createTodo";
  setCurrentPage: React.Dispatch<
    React.SetStateAction<"onboarding" | "viewTodo" | "createTodo">
  >;
  storage: Todo[];
  setStorage: React.Dispatch<React.SetStateAction<Todo[]>>;
  theme: any;
  themeMode: "light" | "dark";
  setThemeMode: React.Dispatch<React.SetStateAction<"light" | "dark">>;
}) => {
  const isDark = themeMode === "dark";

  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  const slideAnim = React.useRef(new Animated.Value(30)).current;
  const scaleBtn = React.useRef(new Animated.Value(1)).current;

  React.useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        delay: 300,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 50,
        friction: 12,
        delay: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleGetStarted = () => {
    Animated.sequence([
      Animated.timing(scaleBtn, {
        toValue: 0.96,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleBtn, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start(() => setCurrentPage("viewTodo"));
  };

  const toggleTheme = () => {
    setThemeMode((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const features = [
    "Capture tasks instantly",
    "Stay focused & organized",
    "Track your progress",
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Theme toggle in top-right corner */}
      <Pressable
        onPress={toggleTheme}
        style={[
          styles.themeToggle,
          {
            backgroundColor: theme.secondary,
            borderColor: theme.border,
          },
        ]}
      >
        <ThemeToggleIcon color={themeMode === "dark" ? "#fcfcfc" : "#060606"} />
      </Pressable>

      {/* Illustration Area */}
      <View style={styles.illustrationArea}>
        <LinearGradient
          colors={
            isDark
              ? ["#1a1a2e", "#16213e", "#0f3460"]
              : ["#e8f4fd", "#dbeafe", "#bfdbfe"]
          }
          style={styles.illustrationBg}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          {/* Decorative circles */}
          <View
            style={[
              styles.decorCircle,
              styles.decorCircle1,
              {
                backgroundColor: isDark
                  ? "rgba(99,102,241,0.15)"
                  : "rgba(99,102,241,0.1)",
              },
            ]}
          />
          <View
            style={[
              styles.decorCircle,
              styles.decorCircle2,
              {
                backgroundColor: isDark
                  ? "rgba(168,85,247,0.1)"
                  : "rgba(168,85,247,0.08)",
              },
            ]}
          />

          {/* Central todo illustration */}
          <View style={styles.illustrationCenter}>
            {/* Big todo card */}
            <View
              style={[
                styles.bigCard,
                {
                  backgroundColor: isDark
                    ? "rgba(255,255,255,0.07)"
                    : "rgba(255,255,255,0.85)",
                  borderColor: isDark
                    ? "rgba(255,255,255,0.1)"
                    : "rgba(0,0,0,0.06)",
                },
              ]}
            >
              <View style={styles.cardRow}>
                <View
                  style={[styles.cardCheck, { backgroundColor: "#6366f1" }]}
                >
                  <CheckIcon color="#fff" />
                </View>
                <View
                  style={[
                    styles.cardLine,
                    {
                      backgroundColor: isDark
                        ? "rgba(255,255,255,0.35)"
                        : "rgba(0,0,0,0.25)",
                      width: "60%",
                    },
                  ]}
                />
              </View>
              <View style={[styles.cardRow, { marginTop: 14 }]}>
                <View
                  style={[
                    styles.cardCheck,
                    {
                      backgroundColor: isDark
                        ? "rgba(255,255,255,0.1)"
                        : "rgba(0,0,0,0.06)",
                      borderWidth: 2,
                      borderColor: isDark
                        ? "rgba(255,255,255,0.2)"
                        : "rgba(0,0,0,0.15)",
                    },
                  ]}
                />
                <View
                  style={[
                    styles.cardLine,
                    {
                      backgroundColor: isDark
                        ? "rgba(255,255,255,0.2)"
                        : "rgba(0,0,0,0.12)",
                      width: "75%",
                    },
                  ]}
                />
              </View>
              <View style={[styles.cardRow, { marginTop: 14 }]}>
                <View
                  style={[styles.cardCheck, { backgroundColor: "#8b5cf6" }]}
                >
                  <CheckIcon color="#fff" />
                </View>
                <View
                  style={[
                    styles.cardLine,
                    {
                      backgroundColor: isDark
                        ? "rgba(255,255,255,0.35)"
                        : "rgba(0,0,0,0.25)",
                      width: "50%",
                    },
                  ]}
                />
              </View>
              <View style={[styles.cardRow, { marginTop: 14 }]}>
                <View
                  style={[
                    styles.cardCheck,
                    {
                      backgroundColor: isDark
                        ? "rgba(255,255,255,0.1)"
                        : "rgba(0,0,0,0.06)",
                      borderWidth: 2,
                      borderColor: isDark
                        ? "rgba(255,255,255,0.2)"
                        : "rgba(0,0,0,0.15)",
                    },
                  ]}
                />
                <View
                  style={[
                    styles.cardLine,
                    {
                      backgroundColor: isDark
                        ? "rgba(255,255,255,0.2)"
                        : "rgba(0,0,0,0.12)",
                      width: "80%",
                    },
                  ]}
                />
              </View>
            </View>

            {/* Small floating cards */}
            <FloatingBubble
              style={[
                styles.bubble,
                styles.bubble1,
                {
                  backgroundColor: "#6366f1",
                  borderRadius: 14,
                  paddingHorizontal: 14,
                  paddingVertical: 8,
                },
              ]}
              text="✓  Task done!"
              delay={600}
            />
            <FloatingBubble
              style={[
                styles.bubble,
                styles.bubble2,
                {
                  backgroundColor: "#8b5cf6",
                  borderRadius: 14,
                  paddingHorizontal: 14,
                  paddingVertical: 8,
                },
              ]}
              text="3 remaining"
              delay={900}
            />
            <FloatingBubble
              style={[
                styles.bubble,
                styles.bubble3,
                {
                  backgroundColor: isDark ? "#1e293b" : "#1e1b4b",
                  borderRadius: 14,
                  paddingHorizontal: 14,
                  paddingVertical: 8,
                },
              ]}
              text="🔥 On a streak"
              delay={1200}
            />
          </View>
        </LinearGradient>
      </View>

      {/* Bottom Sheet Content */}
      <Animated.View
        style={[
          styles.bottomSheet,
          {
            backgroundColor: theme.background,
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        {/* Pill indicator */}
        <View style={[styles.pill, { backgroundColor: theme.muted }]} />

        <Text style={[styles.headline, { color: theme.foreground }]}>
          Your tasks,{"\n"}
          <Text style={styles.headlineAccent}>beautifully</Text> organized.
        </Text>

        <Text style={[styles.subtitle, { color: theme.mutedForeground }]}>
          The simplest way to capture, organize, and crush your daily tasks.
        </Text>

        {/* Feature pills */}
        <View style={styles.features}>
          {features.map((f, i) => (
            <View
              key={i}
              style={[
                styles.featurePill,
                {
                  backgroundColor: theme.secondary,
                  borderColor: theme.border,
                },
              ]}
            >
              <View
                style={[
                  styles.featureDot,
                  {
                    backgroundColor:
                      i === 0 ? "#6366f1" : i === 1 ? "#8b5cf6" : "#a78bfa",
                  },
                ]}
              />
              <Text
                style={[
                  styles.featureText,
                  { color: theme.secondaryForeground },
                ]}
              >
                {f}
              </Text>
            </View>
          ))}
        </View>

        {/* CTA Button */}
        <Animated.View style={{ transform: [{ scale: scaleBtn }] }}>
          <Pressable onPress={handleGetStarted}>
            <LinearGradient
              colors={["#6366f1", "#8b5cf6"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.ctaButton}
            >
              <View style={styles.ctaContent}>
                <Text style={styles.ctaText}>Get Started</Text>
                <ArrowRight size={20} color="#fff" strokeWidth={2.5} />
              </View>
            </LinearGradient>
          </Pressable>
        </Animated.View>
      </Animated.View>
    </View>
  );
};

export default Onboarding;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  themeToggle: {
    position: "absolute",
    top: 16,
    right: 16,
    zIndex: 10,
    width: 42,
    height: 42,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
  themeIcon: {
    fontSize: 18,
  },
  illustrationArea: {
    height: height * 0.5,
  },
  illustrationBg: {
    flex: 1,
    overflow: "hidden",
  },
  ctaContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  decorCircle: {
    position: "absolute",
    borderRadius: 999,
  },
  decorCircle1: {
    width: 280,
    height: 280,
    top: -60,
    right: -80,
  },
  decorCircle2: {
    width: 200,
    height: 200,
    bottom: -40,
    left: -60,
  },
  illustrationCenter: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  bigCard: {
    width: width * 0.62,
    borderRadius: 22,
    paddingHorizontal: 20,
    paddingVertical: 22,
    borderWidth: 1,
  },
  cardRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  cardCheck: {
    width: 24,
    height: 24,
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
  },
  cardLine: {
    height: 10,
    borderRadius: 6,
  },
  bubble: {
    position: "absolute",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
  },
  bubble1: {
    top: "12%",
    right: "4%",
  },
  bubble2: {
    bottom: "18%",
    right: "6%",
  },
  bubble3: {
    bottom: "14%",
    left: "5%",
  },
  bottomSheet: {
    flex: 1,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 28,
    paddingTop: 20,
    paddingBottom: 16,
    marginTop: -28,
  },
  pill: {
    width: 40,
    height: 4,
    borderRadius: 2,
    alignSelf: "center",
    marginBottom: 28,
  },
  headline: {
    fontSize: 34,
    fontWeight: "800",
    letterSpacing: -1,
    lineHeight: 42,
  },
  headlineAccent: {
    color: "#6366f1",
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 23,
    marginTop: 12,
    fontWeight: "400",
  },
  features: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 22,
    marginBottom: 28,
  },
  featurePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 100,
    borderWidth: 1,
  },
  featureDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  featureText: {
    fontSize: 13,
    fontWeight: "500",
  },
  ctaButton: {
    height: 58,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  ctaText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
});
