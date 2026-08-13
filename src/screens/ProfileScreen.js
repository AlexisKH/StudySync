import React, { useState } from "react";
import { View, Text } from "react-native";
import { CommonActions } from "@react-navigation/native";
import { useSelector, useDispatch } from "react-redux";
import { useClerk, useUser } from "@clerk/expo";

import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";

import globalStyles from "../styles/globalStyles";
import { updateProfile } from "../redux/actions/userActions";

export default function ProfileScreen({ navigation }) {
  const dispatch = useDispatch();

  const { signOut } = useClerk();
  const { user: clerkUser } = useUser();

  const user = useSelector((state) => state.user);

  const courses = useSelector((state) => state.courses.courses);
  const assignments = useSelector((state) => state.assignments.assignments);
  const tasks = useSelector((state) => state.tasks.tasks);

  const [isEditing, setIsEditing] = useState(false);

  const [name, setName] = useState(
    clerkUser?.firstName || clerkUser?.fullName || "",
  );

  const [major, setMajor] = useState(user.major || "");
  const [errors, setErrors] = useState({});

  const completedAssignments = assignments.filter(
    (assignment) => assignment.completed,
  ).length;

  const completedTasks = tasks.filter((task) => task.completed).length;

  function getInitials(fullName) {
    if (!fullName) {
      return "?";
    }

    const parts = fullName.trim().split(" ");

    return parts
      .map((part) => part.charAt(0).toUpperCase())
      .slice(0, 2)
      .join("");
  }

  function formatJoinedDate(createdAt) {
    if (!createdAt) {
      return "N/A";
    }

    const date = new Date(createdAt);

    return date.toLocaleDateString();
  }

  async function handleSave() {
    if (!name.trim()) {
      setErrors({
        name: "Name can't be empty",
      });

      return;
    }

    try {
      setErrors({});
      await clerkUser.update({
        firstName: name.trim(),
      });

      dispatch(
        updateProfile({
          major: major.trim(),
        }),
      );

      setIsEditing(false);
    } catch (error) {
      console.log("Profile update error:", error);

      setErrors({
        name: "Unable to update profile.",
      });
    }
  }

  function handleCancel() {
    setName(clerkUser?.firstName || clerkUser?.fullName || "");

    setMajor(user.major || "");

    setErrors({});
    setIsEditing(false);
  }

  async function handleLogout() {
    try {
      await signOut();

      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: "Login" }],
        }),
      );
    } catch (error) {
      console.log("Clerk logout error:", error);
    }
  }

  const displayName =
    clerkUser?.firstName || clerkUser?.fullName || "Unnamed Student";

  return (
    <View style={globalStyles.container}>
      <View style={globalStyles.profileAvatarCircle}>
        <Text style={globalStyles.profileAvatarText}>
          {getInitials(displayName)}
        </Text>
      </View>

      {isEditing ? (
        <View style={globalStyles.profileInfo}>
          <Text style={globalStyles.subtitle}>Name:</Text>

          <CustomInput
            placeholder="Name"
            value={name}
            onChangeText={setName}
            error={errors.name}
          />

          <Text style={globalStyles.subtitle}>Field of Study:</Text>

          <CustomInput
            placeholder="Field of Study"
            value={major}
            onChangeText={setMajor}
          />

          <CustomButton title="Save Changes" onPress={handleSave} />

          <CustomButton title="Cancel" onPress={handleCancel} />
        </View>
      ) : (
        <View style={globalStyles.profileInfo}>
          <Text style={globalStyles.profileName}>{displayName}</Text>

          <Text style={globalStyles.profileEmail}>
            {clerkUser?.primaryEmailAddress?.emailAddress || ""}
          </Text>

          {user.major ? (
            <Text style={globalStyles.profileMajor}>{user.major}</Text>
          ) : null}

          {/* Member Since */}

          <View style={globalStyles.memberCard}>
            <Text style={globalStyles.statLabel}>Member Since</Text>

            <Text style={globalStyles.statValue}>
              {formatJoinedDate(clerkUser?.createdAt)}
            </Text>
          </View>

          <View style={globalStyles.divider} />

          <Text style={[globalStyles.sectionTitle, { textAlign: "center" }]}>
            Study Statistics
          </Text>

          <View style={globalStyles.statsContainer}>
            <View style={globalStyles.statBox}>
              <Text style={globalStyles.statNumber}>{courses.length}</Text>

              <Text style={globalStyles.statLabel}>Courses</Text>
            </View>

            <View style={globalStyles.statBox}>
              <Text style={globalStyles.statNumber}>
                {completedAssignments}
              </Text>

              <Text style={globalStyles.statLabel}>Assignments</Text>
            </View>

            <View style={globalStyles.statBox}>
              <Text style={globalStyles.statNumber}>{completedTasks}</Text>

              <Text style={globalStyles.statLabel}>Tasks Done</Text>
            </View>
          </View>

          <View style={globalStyles.divider} />

          <CustomButton
            title="Edit Profile"
            onPress={() => {
              setName(clerkUser?.firstName || clerkUser?.fullName || "");
              setMajor(user.major || "");
              setIsEditing(true);
            }}
          />

          <CustomButton title="Log Out" onPress={handleLogout} />
        </View>
      )}
    </View>
  );
}
