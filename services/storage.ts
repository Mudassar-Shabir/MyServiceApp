import AsyncStorage from '@react-native-async-storage/async-storage';

const BOOKING_KEY = '@my_bookings';

export const saveBooking = async (booking: any) => {
  try {
    // 1. Get existing bookings from storage
    const existingBookings = await AsyncStorage.getItem(BOOKING_KEY);
    let bookings = existingBookings ? JSON.parse(existingBookings) : [];

    // 2. Add the new booking to the list
    bookings.push(booking);

    // 3. Save the whole list back as a string
    await AsyncStorage.setItem(BOOKING_KEY, JSON.stringify(bookings));
    console.log("Booking Saved Locally!");
  } catch (e) {
    console.error("Error saving booking", e);
  }
};

export const getBookings = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(BOOKING_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error("Error reading bookings", e);
    return [];
  }
};

export const deleteBooking = async (id: string) => {
  try {
    const existing = await AsyncStorage.getItem(BOOKING_KEY);
    if (existing) {
      const bookings = JSON.parse(existing);
      // We keep everything that DOES NOT match the ID we want to delete
      const filtered = bookings.filter((item: any) => item.id !== id);
      await AsyncStorage.setItem(BOOKING_KEY, JSON.stringify(filtered));
    }
  } catch (e) {
    console.error("Delete failed", e);
  }
};