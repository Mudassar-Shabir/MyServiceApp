import { StyleSheet, FlatList, View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router'; 

interface Service {
  id: string;
  name: string;
  price: string;
  category: string;
}

const SERVICES: Service[] = [
  { id: '1', name: 'Home Cleaning', price: '$50', category: 'Cleaning' },
  { id: '2', name: 'AC Repair', price: '$80', category: 'Repairs' },
  { id: '3', name: 'Car Wash', price: '$30', category: 'Automotive' },
];

export default function HomeScreen() {
  const router = useRouter(); // IMPORTANT: Add this

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Available Services</Text>
      
      <FlatList
        data={SERVICES}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card}
            onPress={() => router.push({
                pathname: "/details/[id]",
                params: { id: item.id, name: item.name, price: item.price }
            })}
          >
            <View>
              <Text style={styles.serviceName}>{item.name}</Text>
              <Text style={styles.category}>{item.category}</Text>
            </View>
            <Text style={styles.price}>{item.price}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, marginTop: 40 },
  card: {
    padding: 15,
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eee'
  },
  serviceName: { fontSize: 18, fontWeight: '600' },
  category: { color: '#666', marginTop: 4 },
  price: { fontSize: 18, fontWeight: 'bold', color: '#2ecc71' }
});