import { Text, View, StyleSheet } from 'react-native';
import ProgressCircle from './ProgressCircle';

type ProgressCardProps = {
  completedHabits: number;
  totalHabits: number;
  progressPercentage: number;
};

function ProgressCard({
  completedHabits,
  totalHabits,
  progressPercentage,
}: ProgressCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.content}>
        <Text style={styles.title}>Seu progresso hoje</Text>

        <Text style={styles.subtitle}>
          {completedHabits} de {totalHabits} hábitos concluídos
        </Text>

        <Text style={styles.message}>Continue assim 🚀</Text>
      </View>

      <ProgressCircle percentage={progressPercentage} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#E3EAF3',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    paddingRight: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#17324D',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: '#6E8197',
    marginBottom: 8,
  },
  message: {
    fontSize: 13,
    color: '#4F8EF7',
    fontWeight: '600',
  },
});

export default ProgressCard;