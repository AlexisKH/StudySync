import React from 'react';
import { View, Text } from 'react-native';
import globalStyles from '../styles/globalStyles';


export default function ProgressBar({ completed, total }) {
    const progress = total === 0
        ? 0
        : Math.min(
            100,
            Math.max(
                0,
                Math.round((completed / total) * 100)
            )
        );

    return (
        <View style={globalStyles.progressContainer}>
            <View style={globalStyles.progressHeader}>
                <Text style={globalStyles.progressTitle}>
                    Course Assignment Progress
                </Text>

                <Text style={globalStyles.progressPercent}>
                    {progress}%
                </Text>
            </View>

            <View style={globalStyles.progressBar}>
                <View
                    style={[
                        globalStyles.progressFill,
                        {
                            width: `${progress}%`
                        }
                    ]}
                />
            </View>

            <Text style={globalStyles.progressSubtext}>
                {completed} of {total} completed
            </Text>
        </View>
    );
}