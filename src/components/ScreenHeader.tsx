import { Text, View, StyleSheet } from 'react-native';

type ScreenHeaderProps = {
  greeting: string;
  name: string;
  date: string;
};

function ScreenHeader({ greeting, name, date }: ScreenHeaderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {greeting}, {name}
      </Text>

      <Text style={styles.subtitle}>
        Hoje é {date}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#17324D',
  },
  subtitle: {
    fontSize: 16,
    color: '#6E8197',
    marginTop: 6,
  },
});

export default ScreenHeader;