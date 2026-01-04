import { createHomeStyles } from '@/assets/styles/home.styles';
import { api } from '@/convex/_generated/api';
import useTheme from '@/hooks/useTheme';
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from 'convex/react';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Text, View } from 'react-native';

const Header = () => {
    const {colors} = useTheme();

    const styles = createHomeStyles(colors);
    const todos = useQuery(api.todos.getTodos);
    const completedCount = todos ? todos.filter((todos) => todos.isCompleted).length : 0
    const totalCount = todos ? todos.length: 0;

    const progressPercentage = totalCount> 0 ? (completedCount/totalCount) * 100 : 0;


  return (
    <View style={styles.header}>
     <View style={styles.titleContainer}>
        <LinearGradient colors={colors.gradients.primary} style={styles.iconContainer}>
            <Ionicons name="flash-outline" size={38} color="#fff"/>
        </LinearGradient>
        <View style={styles.titleTextContainer}>
            <Text style={styles.title}>Today&apos;s Tasks</Text>
            <Text style={styles.subtitle}>
                {completedCount} of {totalCount} completed
            </Text>
        </View>
     </View>
     {totalCount>0 &&(
     <View style={styles.progressContainer}>
        <View style={styles.progressBarContainer}>
          <View style={styles.progressBar}>
            <LinearGradient
              colors={colors.gradients.success}
              style={[styles.progressFill, { width: `${progressPercentage}%` }]}
            />
          </View>
          <Text style={styles.progressText}>{Math.round(progressPercentage)}%</Text>
        </View>
      </View>)}
    </View>
  )
}

export default Header