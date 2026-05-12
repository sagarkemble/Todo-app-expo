import ThemeToggleIcon from "@/components/ThemeToggleIcon";
import Todo from "@/types/todo.type";
import { Plus } from "lucide-react-native";
import React from "react";
import {
  Animated,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const CheckBox = ({
  checked,
  onPress,
}: {
  checked: boolean;
  onPress: () => void;
}) => {
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.8,
        duration: 80,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 200,
        friction: 6,
        useNativeDriver: true,
      }),
    ]).start();
    onPress();
  };

  return (
    <Pressable onPress={handlePress}>
      <Animated.View
        style={[
          styles.checkbox,
          checked && styles.checkboxChecked,
          { transform: [{ scale: scaleAnim }] },
        ]}
      >
        {checked && (
          <View style={styles.checkmark}>
            <View style={styles.checkmarkInner} />
          </View>
        )}
      </Animated.View>
    </Pressable>
  );
};

const TodoItem = ({
  item,
  onToggle,
  theme,
}: {
  item: Todo;
  onToggle: (id: string) => void;
  theme: any;
}) => {
  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  const slideAnim = React.useRef(new Animated.Value(12)).current;

  React.useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 350,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 80,
        friction: 12,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View
      style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}
    >
      <Pressable
        style={({ pressed }) => [
          styles.todoCard,
          {
            backgroundColor: theme.card,
            borderColor: item.isCompleted ? "transparent" : theme.border,
            opacity: pressed ? 0.85 : item.isCompleted ? 0.55 : 1,
            ...theme.shadow,
          },
        ]}
        onPress={() => onToggle(item.id)}
      >
        <CheckBox
          checked={item.isCompleted}
          onPress={() => onToggle(item.id)}
        />
        <View style={styles.todoContent}>
          <Text
            style={[
              styles.todoTitle,
              {
                color: theme.foreground,
                textDecorationLine: item.isCompleted ? "line-through" : "none",
              },
            ]}
            numberOfLines={1}
          >
            {item.title}
          </Text>
          {item.description ? (
            <Text
              style={[styles.todoDesc, { color: theme.mutedForeground }]}
              numberOfLines={1}
            >
              {item.description}
            </Text>
          ) : null}
        </View>
        {item.isCompleted && (
          <View style={[styles.doneBadge, { backgroundColor: theme.accent }]}>
            <Text
              style={[styles.doneBadgeText, { color: theme.accentForeground }]}
            >
              Done
            </Text>
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
};

const ViewTodo = ({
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
  themeMode: "light" | "dark";
  setThemeMode: React.Dispatch<React.SetStateAction<"light" | "dark">>;
  theme: any;
}) => {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [activeFilter, setActiveFilter] = React.useState<
    "all" | "active" | "done"
  >("all");

  const completed = storage.filter((t) => t.isCompleted).length;
  const total = storage.length;
  const progressWidth = total > 0 ? (completed / total) * 100 : 0;

  const filteredTodos = React.useMemo(() => {
    return [...storage].reverse().filter((todo) => {
      const matchSearch = todo.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      if (!matchSearch) return false;
      if (activeFilter === "active") return !todo.isCompleted;
      if (activeFilter === "done") return todo.isCompleted;
      return true;
    });
  }, [storage, searchQuery, activeFilter]);

  const handleOnTodoPress = (id: string) => {
    setStorage(
      storage.map((todo) =>
        todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo,
      ),
    );
  };

  const toggleTheme = () => {
    setThemeMode((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const filters: { key: "all" | "active" | "done"; label: string }[] = [
    { key: "all", label: "All" },
    { key: "active", label: "Active" },
    { key: "done", label: "Done" },
  ];

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text
              style={[styles.headerLabel, { color: theme.mutedForeground }]}
            >
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}
            </Text>
            <Text style={[styles.heading, { color: theme.foreground }]}>
              My Todos
            </Text>
          </View>

          <View style={styles.headerActions}>
            {/* Theme toggle moon/sun button */}
            <Pressable
              onPress={toggleTheme}
              style={[
                styles.iconButton,
                {
                  backgroundColor: theme.secondary,
                  borderColor: theme.border,
                },
              ]}
            >
              <ThemeToggleIcon
                color={themeMode === "dark" ? "#fcfcfc" : "#060606"}
              />
            </Pressable>

            {/* Add todo button */}
            <Pressable
              onPress={() => setCurrentPage("createTodo")}
              style={[styles.addButton, { backgroundColor: "#6366f1" }]}
            >
              <Plus size={22} color="#fff" strokeWidth={2.5} />
            </Pressable>
          </View>
        </View>

        {/* Progress bar */}
        <View
          style={[styles.progressContainer, { backgroundColor: theme.muted }]}
        >
          <View
            style={[styles.progressBar, { width: `${progressWidth}%` as any }]}
          />
        </View>
        <Text style={[styles.progressLabel, { color: theme.mutedForeground }]}>
          {completed} of {total} tasks completed
        </Text>
      </View>

      {/* Search */}
      <View
        style={[
          styles.searchWrapper,
          {
            backgroundColor: theme.card,
            borderColor: theme.border,
            ...theme.shadow,
          },
        ]}
      >
        <Text style={[styles.searchIcon, { color: theme.mutedForeground }]}>
          ⌕
        </Text>
        <TextInput
          placeholder="Search todos..."
          placeholderTextColor={theme.mutedForeground}
          value={searchQuery}
          onChangeText={setSearchQuery}
          style={[styles.searchInput, { color: theme.foreground }]}
        />
        {searchQuery.length > 0 && (
          <Pressable onPress={() => setSearchQuery("")}>
            <Text
              style={[styles.searchClear, { color: theme.mutedForeground }]}
            >
              ✕
            </Text>
          </Pressable>
        )}
      </View>

      {/* Filter tabs */}
      <View style={styles.filters}>
        {filters.map((f) => (
          <Pressable
            key={f.key}
            onPress={() => setActiveFilter(f.key)}
            style={[
              styles.filterTab,
              activeFilter === f.key
                ? { backgroundColor: theme.primary }
                : { backgroundColor: theme.secondary },
            ]}
          >
            <Text
              style={[
                styles.filterText,
                {
                  color:
                    activeFilter === f.key
                      ? theme.primaryForeground
                      : theme.secondaryForeground,
                },
              ]}
            >
              {f.label}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* List */}
      <FlatList
        contentContainerStyle={styles.list}
        data={filteredTodos}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>✓</Text>
            <Text style={[styles.emptyText, { color: theme.mutedForeground }]}>
              {searchQuery
                ? "No results found"
                : activeFilter === "done"
                  ? "Nothing completed yet"
                  : "All clear! Add a task."}
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <TodoItem item={item} onToggle={handleOnTodoPress} theme={theme} />
        )}
      />
    </View>
  );
};

export default ViewTodo;

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 20,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 18,
  },
  headerLabel: {
    fontSize: 13,
    fontWeight: "500",
    marginBottom: 4,
    letterSpacing: 0.2,
  },
  heading: {
    fontSize: 32,
    fontWeight: "800",
    letterSpacing: -0.8,
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 6,
  },
  iconButton: {
    width: 46,
    height: 46,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
  addButton: {
    width: 46,
    height: 46,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  progressContainer: {
    height: 6,
    borderRadius: 4,
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    borderRadius: 4,
    backgroundColor: "#6366f1",
  },
  progressLabel: {
    fontSize: 12,
    marginTop: 7,
    fontWeight: "500",
  },
  searchWrapper: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 24,
    marginBottom: 14,
    height: 50,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 14,
    gap: 8,
  },
  searchIcon: {
    fontSize: 20,
    marginTop: -2,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    fontWeight: "400",
  },
  searchClear: {
    fontSize: 14,
    padding: 4,
  },
  filters: {
    flexDirection: "row",
    paddingHorizontal: 24,
    gap: 8,
    marginBottom: 16,
  },
  filterTab: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 100,
  },
  filterText: {
    fontSize: 13,
    fontWeight: "600",
  },
  list: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    gap: 10,
  },
  todoCard: {
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    borderWidth: 1,
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "#6366f1",
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxChecked: {
    backgroundColor: "#6366f1",
    borderColor: "#6366f1",
  },
  checkmark: {
    alignItems: "center",
    justifyContent: "center",
  },
  checkmarkInner: {
    width: 10,
    height: 6,
    borderLeftWidth: 2.5,
    borderBottomWidth: 2.5,
    borderColor: "#fff",
    transform: [{ rotate: "-45deg" }, { translateY: -1 }],
  },
  todoContent: {
    flex: 1,
    gap: 3,
  },
  todoTitle: {
    fontSize: 15,
    fontWeight: "600",
    letterSpacing: -0.2,
  },
  todoDesc: {
    fontSize: 13,
    fontWeight: "400",
  },
  doneBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  doneBadgeText: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.4,
  },
  emptyState: {
    alignItems: "center",
    paddingTop: 60,
    gap: 12,
  },
  emptyIcon: {
    fontSize: 42,
    opacity: 0.2,
  },
  emptyText: {
    fontSize: 15,
    fontWeight: "500",
  },
});
