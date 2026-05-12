import Todo from "@/types/todo.type";
import * as React from "react";
const useStorage = () => {
  const [storage, setStorage] = React.useState<Todo[]>([
    {
      id: "1",
      title: "Complete React Native onboarding UI",
      description:
        "Finish the onboarding screens for the todo app with illustrations and buttons.",
      isCompleted: false,
      createdAt: new Date("2026-05-10T09:00:00"),
      updatedAt: new Date("2026-05-10T11:30:00"),
    },
    {
      id: "2",
      title: "Add AsyncStorage support",
      description: "Store todos locally using AsyncStorage in Expo app.",
      isCompleted: false,
      createdAt: new Date("2026-05-11T08:15:00"),
      updatedAt: new Date("2026-05-11T08:15:00"),
    },
    {
      id: "3",
      title: "Design create todo screen",
      description:
        "Build UI for adding new tasks with title and description input fields.",
      isCompleted: false,
      createdAt: new Date("2026-05-11T10:00:00"),
      updatedAt: new Date("2026-05-11T10:45:00"),
    },
    {
      id: "4",
      title: "Implement dark mode",
      description: "Add dark mode support for the Expo todo application.",
      isCompleted: false,
      createdAt: new Date("2026-05-11T14:20:00"),
      updatedAt: new Date("2026-05-11T14:20:00"),
    },
    {
      id: "5",
      title: "Buy groceries",
      description: "Milk, eggs, bread, fruits, and coffee.",
      isCompleted: true,
      createdAt: new Date("2026-05-09T18:00:00"),
      updatedAt: new Date("2026-05-09T19:10:00"),
    },
    {
      id: "6",
      title: "Workout session",
      description: "Complete 45 minutes of strength training.",
      isCompleted: false,
      createdAt: new Date("2026-05-12T06:30:00"),
      updatedAt: new Date("2026-05-12T06:30:00"),
    },
    {
      id: "7",
      title: "Read TypeScript docs",
      description: "Learn about interfaces, generics, and utility types.",
      isCompleted: true,
      createdAt: new Date("2026-05-08T20:00:00"),
      updatedAt: new Date("2026-05-08T22:00:00"),
    },
    {
      id: "8",
      title: "Call client",
      description: "Discuss sticker customization requirements and pricing.",
      isCompleted: false,
      createdAt: new Date("2026-05-12T11:00:00"),
      updatedAt: new Date("2026-05-12T11:00:00"),
    },
    {
      id: "9",
      title: "Fix todo checkbox bug",
      description: "Resolve checkbox state update issue in todo list.",
      isCompleted: false,
      createdAt: new Date("2026-05-12T13:15:00"),
      updatedAt: new Date("2026-05-12T13:45:00"),
    },
    {
      id: "10",
      title: "Post app progress on social media",
      description:
        "Share the first Expo app UI progress on Instagram/LinkedIn.",
      isCompleted: true,
      createdAt: new Date("2026-05-11T19:00:00"),
      updatedAt: new Date("2026-05-11T19:30:00"),
    },
  ]);
  return {
    storage,
    setStorage,
  };
};
export default useStorage;
