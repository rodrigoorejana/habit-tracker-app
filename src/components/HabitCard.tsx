import { Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { Habit } from '../types';

type HabitCardProps = {
  habit: Habit;
  onToggle: (id: number) => void;
};

function HabitCard({ habit, onToggle }: HabitCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.content}>
        <Text style={styles.title}>
          {habit.icon} {habit.name}
        </Text>

        <Text style={styles.subtitle}>
          {habit.frequency} • {habit.time}
        </Text>
      </View>

      <TouchableOpacity
        onPress={() => onToggle(habit.id)}
        style={[
          styles.checkButton,
          habit.completed && styles.checkButtonCompleted,
        ]}
      >
        {habit.completed && <Text style={styles.checkMark}>✓</Text>}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E3EAF3',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#17324D',
  },
  subtitle: {
    fontSize: 14,
    color: '#6E8197',
    marginTop: 6,
  },
  checkButton: {
    width: 30,
    height: 30,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#4F8EF7',
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 16,
  },
  checkButtonCompleted: {
    backgroundColor: '#4F8EF7',
  },
  checkMark: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default HabitCard;