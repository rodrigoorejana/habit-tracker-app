import { Text, View, StyleSheet } from 'react-native';

function NewHabitScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tela de Novo Hábito</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F8FC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#17324D',
  },
});

export default NewHabitScreen;