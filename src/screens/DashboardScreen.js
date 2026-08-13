import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { useUser } from "@clerk/expo";
import { Ionicons } from "@expo/vector-icons";

import AssignmentCard from "../components/AssignmentCard";
import globalStyles from "../styles/globalStyles";
import { Colors } from "../styles/colors";
import { toggleTask } from "../redux/actions/taskActions";

export default function DashboardScreen({ navigation }) {
  const { user } = useUser();
  const dispatch = useDispatch();
  const username = user?.fullName || "Student";

  const assignments = useSelector((state) =>
    Array.isArray(state.assignments?.assignments)
      ? state.assignments.assignments
      : [],
  );

  const courses = useSelector((state) => state.courses.courses);

  const upcomingAssignments = assignments
    .filter((assignment) => !assignment.completed)
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

  const displayedAssignments = upcomingAssignments.slice(0, 3);

  const getCourseCode = (courseId) => {
    const course = courses.find((course) => course.id === courseId);

    return course ? course.code : "Unknown Course";
  };

  const tasks = useSelector((state) =>
    Array.isArray(state.tasks?.tasks) ? state.tasks.tasks : [],
  );

  const incompleteTasks = tasks.filter((task) => !task.completed);

  const displayedTasks = incompleteTasks.slice(0, 3);

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Welcome, {username}</Text>

      <View style={globalStyles.divider} />

      <View style={globalStyles.headerRow}>
        <Text style={globalStyles.sectionTitle}>Upcoming Assignments</Text>

        <TouchableOpacity onPress={() => navigation.navigate("Assignments")}>
          <Text style={styles.viewAllText}>View All →</Text>
        </TouchableOpacity>
      </View>

      {displayedAssignments.length === 0 ? (
        <Text style={globalStyles.emptyText}>No upcoming assignments.</Text>
      ) : (
        displayedAssignments.map((assignment) => (
          <AssignmentCard
            key={assignment.id}
            title={assignment.title}
            course={getCourseCode(assignment.courseId)}
            dueDate={assignment.dueDate}
            completed={assignment.completed}
            onPress={() =>
              navigation.navigate("AssignmentDetails", {
                id: assignment.id,
                title: assignment.title,
                courseId: assignment.courseId,
                dueDate: assignment.dueDate,
                completed: assignment.completed,
              })
            }
          />
        ))
      )}

      <View style={globalStyles.divider} />

      <View style={globalStyles.headerRow}>
        <Text style={globalStyles.sectionTitle}>Tasks</Text>

        <TouchableOpacity onPress={() => navigation.navigate("Tasks")}>
          <Text style={styles.viewAllText}>View All →</Text>
        </TouchableOpacity>
      </View>

      {displayedTasks.length === 0 ? (
        <Text style={globalStyles.emptyText}>No incomplete tasks.</Text>
      ) : (
        displayedTasks.map((task) => (
          <View key={task.id} style={globalStyles.taskItem}>
            <TouchableOpacity onPress={() => dispatch(toggleTask(task.id))}>
              <Ionicons name="square-outline" size={24} color="#666" />
            </TouchableOpacity>

            <TouchableOpacity
              style={globalStyles.taskContent}
              onPress={() => navigation.navigate("Tasks")}
            >
              <Text style={globalStyles.taskText}>{task.title}</Text>
            </TouchableOpacity>
          </View>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  viewAllButton: {
    alignItems: "center",
    paddingVertical: 12,
    marginTop: 5,
  },

  viewAllText: {
    color: Colors.primary,
    fontSize: 16,
    fontWeight: "bold",
  },
});
