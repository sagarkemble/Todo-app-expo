import Todo from "@/types/todo.type";
import { LinearGradient } from "expo-linear-gradient";
import { ArrowLeft } from "lucide-react-native";
import React from "react";
import {
  Animated,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const CreateTodo = ({
  currentPage,
  setCurrentPage,
  storage,
  setStorage,
  theme,
  themeMode,
  setThemeMode,
}: {
  currentPage: string;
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

  const [title, setTitle] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [titleFocused, setTitleFocused] = React.useState(false);
  const [descFocused, setDescFocused] = React.useState(false);

  const slideAnim = React.useRef(new Animated.Value(40)).current;
  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  const btnScale = React.useRef(new Animated.Value(1)).current;

  React.useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 60,
        friction: 12,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleCreate = () => {
    if (!title.trim()) {
      Animated.sequence([
        Animated.timing(btnScale, {
          toValue: 0.97,
          duration: 60,
          useNativeDriver: true,
        }),
        Animated.timing(btnScale, {
          toValue: 1,
          duration: 60,
          useNativeDriver: true,
        }),
      ]).start();
      return;
    }

    Animated.sequence([
      Animated.timing(btnScale, {
        toValue: 0.96,
        duration: 80,
        useNativeDriver: true,
      }),
      Animated.timing(btnScale, {
        toValue: 1,
        duration: 80,
        useNativeDriver: true,
      }),
    ]).start();

    const newTodo: Todo = {
      id: Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      isCompleted: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setStorage([...storage, newTodo]);
    setCurrentPage("viewTodo");
  };

  const charCount = title.length;
  const maxChars = 80;

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        style={[styles.screen, { backgroundColor: theme.background }]}
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable
            onPress={() => setCurrentPage("viewTodo")}
            style={[
              styles.backButton,
              { backgroundColor: theme.secondary, borderColor: theme.border },
            ]}
          >
            <ArrowLeft
              size={20}
              color={theme.secondaryForeground}
              strokeWidth={2.2}
            />
          </Pressable>

          <View style={{ flex: 1 }}>
            <Text
              style={[styles.headerLabel, { color: theme.mutedForeground }]}
            >
              New Task
            </Text>
            <Text style={[styles.heading, { color: theme.foreground }]}>
              Create Todo
            </Text>
          </View>

          <View style={{ width: 42 }} />
        </View>

        {/* Form */}
        <Animated.View
          style={[
            styles.form,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
          ]}
        >
          {/* Title field */}
          <View style={styles.fieldGroup}>
            <View style={styles.labelRow}>
              <Text style={[styles.label, { color: theme.foreground }]}>
                Title
              </Text>
              <Text
                style={[
                  styles.charCount,
                  {
                    color:
                      charCount > maxChars * 0.8
                        ? theme.destructive
                        : theme.mutedForeground,
                  },
                ]}
              >
                {charCount}/{maxChars}
              </Text>
            </View>
            <View
              style={[
                styles.inputWrapper,
                {
                  backgroundColor: theme.card,
                  borderColor: titleFocused ? theme.ring : theme.border,
                  borderWidth: titleFocused ? 2 : 1,
                  ...theme.shadow,
                },
              ]}
            >
              <TextInput
                placeholder="What needs to be done?"
                placeholderTextColor={theme.mutedForeground}
                value={title}
                onChangeText={(t) => setTitle(t.slice(0, maxChars))}
                onFocus={() => setTitleFocused(true)}
                onBlur={() => setTitleFocused(false)}
                style={[styles.input, { color: theme.foreground }]}
                returnKeyType="next"
              />
            </View>
          </View>

          {/* Description field */}
          <View style={styles.fieldGroup}>
            <View style={styles.labelRow}>
              <Text style={[styles.label, { color: theme.foreground }]}>
                Description
              </Text>
              <Text
                style={[
                  styles.optionalTag,
                  {
                    color: theme.mutedForeground,
                    backgroundColor: theme.muted,
                  },
                ]}
              >
                optional
              </Text>
            </View>
            <View
              style={[
                styles.textAreaWrapper,
                {
                  backgroundColor: theme.card,
                  borderColor: descFocused ? theme.ring : theme.border,
                  borderWidth: descFocused ? 2 : 1,
                  ...theme.shadow,
                },
              ]}
            >
              <TextInput
                placeholder="Add any details, notes, or context..."
                placeholderTextColor={theme.mutedForeground}
                value={description}
                onChangeText={setDescription}
                onFocus={() => setDescFocused(true)}
                onBlur={() => setDescFocused(false)}
                multiline
                textAlignVertical="top"
                style={[styles.textArea, { color: theme.foreground }]}
              />
            </View>
          </View>

          {/* Preview card */}
          {title.length > 0 && (
            <Animated.View
              style={[
                styles.previewCard,
                {
                  backgroundColor: theme.card,
                  borderColor: theme.border,
                  ...theme.shadow,
                },
              ]}
            >
              <Text
                style={[styles.previewLabel, { color: theme.mutedForeground }]}
              >
                Preview
              </Text>
              <View style={styles.previewRow}>
                <View
                  style={[styles.previewCheckbox, { borderColor: theme.ring }]}
                />
                <View style={{ flex: 1 }}>
                  <Text
                    style={[
                      styles.previewTitle,
                      { color: theme.cardForeground },
                    ]}
                    numberOfLines={1}
                  >
                    {title}
                  </Text>
                  {description ? (
                    <Text
                      style={[
                        styles.previewDesc,
                        { color: theme.mutedForeground },
                      ]}
                      numberOfLines={1}
                    >
                      {description}
                    </Text>
                  ) : null}
                </View>
              </View>
            </Animated.View>
          )}

          {/* Create button */}
          <Animated.View
            style={{ transform: [{ scale: btnScale }], marginTop: 8 }}
          >
            <Pressable onPress={handleCreate} disabled={!title.trim()}>
              <LinearGradient
                colors={
                  title.trim()
                    ? ["#6366f1", "#8b5cf6"]
                    : [theme.muted, theme.muted]
                }
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.createButton}
              >
                <Text
                  style={[
                    styles.createButtonText,
                    {
                      color: title.trim() ? "#fff" : theme.mutedForeground,
                    },
                  ]}
                >
                  Add Task
                </Text>
              </LinearGradient>
            </Pressable>
          </Animated.View>

          {/* Cancel */}
          <Pressable
            onPress={() => setCurrentPage("viewTodo")}
            style={styles.cancelButton}
          >
            <Text style={[styles.cancelText, { color: theme.mutedForeground }]}>
              Cancel
            </Text>
          </Pressable>
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default CreateTodo;

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 24,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
  backIcon: {
    fontSize: 20,
    fontWeight: "600",
  },
  headerLabel: {
    fontSize: 12,
    fontWeight: "600",
    letterSpacing: 0.8,
    textTransform: "uppercase",
    marginBottom: 2,
  },
  heading: {
    fontSize: 26,
    fontWeight: "800",
    letterSpacing: -0.6,
  },
  themeButton: {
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
  form: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    gap: 20,
  },
  fieldGroup: { gap: 9 },
  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 0.1,
  },
  charCount: {
    fontSize: 12,
    fontWeight: "500",
  },
  optionalTag: {
    fontSize: 11,
    fontWeight: "600",
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 6,
  },
  inputWrapper: {
    borderRadius: 16,
    overflow: "hidden",
  },
  input: {
    height: 54,
    paddingHorizontal: 16,
    fontSize: 16,
    fontWeight: "400",
  },
  textAreaWrapper: {
    borderRadius: 16,
    overflow: "hidden",
  },
  textArea: {
    minHeight: 140,
    padding: 16,
    fontSize: 15,
    lineHeight: 22,
  },
  previewCard: {
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    gap: 10,
  },
  previewLabel: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  previewRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  previewCheckbox: {
    width: 22,
    height: 22,
    borderRadius: 7,
    borderWidth: 2,
  },
  previewTitle: {
    fontSize: 15,
    fontWeight: "600",
  },
  previewDesc: {
    fontSize: 13,
    marginTop: 2,
  },
  createButton: {
    height: 58,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  createButtonText: {
    fontSize: 17,
    fontWeight: "700",
    letterSpacing: 0.2,
  },
  cancelButton: {
    alignItems: "center",
    paddingVertical: 12,
  },
  cancelText: {
    fontSize: 15,
    fontWeight: "500",
  },
});
