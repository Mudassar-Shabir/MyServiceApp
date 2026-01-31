import { StyleSheet, FlatList, View, Text, TouchableOpacity, Alert } from 'react-native';
import { useState, useCallback } from 'react'; // Add useCallback
import { useFocusEffect } from 'expo-router'; // Add this
import { getBookings } from '../../services/storage';
import { deleteBooking } from '../../services/storage';
// 1. Tell TypeScript what a Booking contains
interface Booking {
  id: string;
  serviceName: string;
  price: string;
  date: string;
}

export default function BookingsScreen() {
  const [myBookings, setMyBookings] = useState<Booking[]>([]);

  // useFocusEffect runs every time you CLICK the tab
  useFocusEffect(
    useCallback(() => {
      const loadData = async () => {
        const data = await getBookings();
        setMyBookings(data);
      };
      loadData();
    }, [])
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Bookings</Text>

      {myBookings.length === 0 ? (
        <Text style={styles.emptyText}>No bookings yet. Go book a service!</Text>
      ) : (
        <FlatList
          data={myBookings}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View>
                <Text style={styles.serviceName}>{item.serviceName}</Text>
                <Text style={styles.details}>{item.date} • {item.price}</Text>
              </View>

              <TouchableOpacity
                onPress={() => {
                  Alert.alert("Cancel", "Are you sure?", [
                    { text: "No" },
                    {
                      text: "Yes", onPress: async () => {
                        await deleteBooking(item.id);
                        const updated = await getBookings(); // Refresh list after delete
                        setMyBookings(updated);
                      }
                    }
                  ]);
                }}
              >
                <Text style={{ color: 'red', fontWeight: 'bold' }}>Cancel</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </View>
  );
}

// ... styles stay the same ...
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, marginTop: 40 },
  emptyText: { textAlign: 'center', marginTop: 50, color: '#888' },
  card: {
    padding: 15,
    backgroundColor: '#f1f1f1',
    borderRadius: 10,
    marginBottom: 10,
  },
  serviceName: { fontSize: 18, fontWeight: 'bold' },
  details: { color: '#666', marginTop: 5 }
});