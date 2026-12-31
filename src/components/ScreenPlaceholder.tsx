import { StyleSheet, Text, View } from 'react-native';

type Props = {
  title: string;
  description: string;
};

export default function ScreenPlaceholder({
  title,
  description,
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#F4F5FA',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#19165C',
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    color: '#73738A',
    textAlign: 'center',
    lineHeight: 21,
  },
});
