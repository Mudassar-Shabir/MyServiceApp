import { useLocalSearchParams, useRouter } from 'expo-router';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
// 1. We import the "save" function you just wrote in storage.ts
import { saveBooking } from '../../services/storage'; 

export default function Details() {
  const { name, price } = useLocalSearchParams();
  const router = useRouter();

  // 2. This is the logic that runs when you click the button
  const handleConfirm = async () => {
    const myNewBooking = {
      id: Date.now().toString(), // Creates a unique ID using the current time
      serviceName: name,
      price: price,
      date: new Date().toLocaleDateString() // Saves today's date
    };

    // 3. Send the data to your storage.ts file
    await saveBooking(myNewBooking);

    alert("Booking Saved to Phone!");
    
    // 4. Move the user to the "My Bookings" tab to see their list
    router.replace("/(tabs)/two"); 
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={{color: 'blue', marginBottom: 20}}>← Back to List</Text>
      </TouchableOpacity>

      <Text style={styles.title}>{name}</Text>
      <Text style={styles.price}>Cost: {price}</Text>
      
      <TouchableOpacity 
        style={styles.button} 
        onPress={handleConfirm} // 5. Link the button to the function
      >
        <Text style={{color: 'white', fontWeight: 'bold'}}>Confirm & Save Booking</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 40, backgroundColor: 'white' },
  title: { fontSize: 30, fontWeight: 'bold' },
  price: { fontSize: 20, color: 'green', marginTop: 10 },
  button: { backgroundColor: 'black', padding: 15, marginTop: 30, borderRadius: 8, alignItems: 'center' }
});