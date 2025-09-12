// import * as Location from "expo-location";
// import { router } from "expo-router";
// import { useEffect, useState } from "react";
// import {
//   ActivityIndicator,
//   Alert,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from "react-native";
// import MapView, { Marker } from "react-native-maps";
// import CustomHeader from "../../components/customHeader";
// import { useAuth } from "../../context/authContext";

// export default function SelectAddressinMap() {
//   const [selectedLocation, setSelectedLocation] = useState(null);
//   const [currentLocation, setCurrentLocation] = useState(null);
//   const [address, setAddress] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [initialLoading, setInitialLoading] = useState(true);
//   const [mapReady, setMapReady] = useState(false);
//   const { coards, SaveAddress } = useAuth();

//   // Default location (Hyderabad)
//   const defaultLocation = {
//     latitude: 17.385,
//     longitude: 78.4867,
//     latitudeDelta: 0.015,
//     longitudeDelta: 0.0121,
//   };

//   useEffect(() => {
//     getCurrentLocation();
//   }, []);

//   // Get current location using expo-location
//   const getCurrentLocation = async () => {
//     try {
//       // Request permissions
//       const { status } = await Location.requestForegroundPermissionsAsync();
//       if (status !== "granted") {
//         Alert.alert(
//           "Permission denied",
//           "Location permission is required to show your current location"
//         );
//         setInitialLoading(false);
//         return;
//       }

//       // Get current position
//       const location = await Location.getCurrentPositionAsync({
//         accuracy: Location.Accuracy.High,
//       });

//       const currentPos = {
//         latitude: location.coords.latitude,
//         longitude: location.coords.longitude,
//         latitudeDelta: 0.015,
//         longitudeDelta: 0.0121,
//       };

//       setCurrentLocation(currentPos);
//       setSelectedLocation({
//         latitude: location.coords.latitude,
//         longitude: location.coords.longitude,
//       });

//       // Get initial address
//       await getAddressFromCoordinates(
//         location.coords.latitude,
//         location.coords.longitude
//       );
//     } catch (error) {
//       console.log("Error getting location:", error);
//       Alert.alert("Error", "Could not get your current location");
//     } finally {
//       setInitialLoading(false);
//     }
//   };

//   // Handle marker drag end
//   const handleMarkerDragEnd = async (event) => {
//     const { latitude, longitude } = event.nativeEvent.coordinate;

//     setSelectedLocation({
//       latitude,
//       longitude,
//     });

//     // Get address from new coordinates
//     await getAddressFromCoordinates(latitude, longitude);
//   };

//   // Handle map press to move marker
//   const handleMapPress = async (event) => {
//     const { latitude, longitude } = event.nativeEvent.coordinate;

//     setSelectedLocation({
//       latitude,
//       longitude,
//     });

//     // Get address from coordinates
//     await getAddressFromCoordinates(latitude, longitude);
//   };

//   // Get address from coordinates using expo-location
//   const getAddressFromCoordinates = async (latitude, longitude) => {
//     setLoading(true);
//     try {
//       const addressResponse = await Location.reverseGeocodeAsync({
//         latitude,
//         longitude,
//       });

//       if (addressResponse && addressResponse.length > 0) {
//         const addr = addressResponse[0];
//         const fullAddress = [
//           addr.name,
//           addr.street,
//           addr.streetNumber,
//           addr.district,
//           addr.city,
//           addr.subregion,
//           addr.region,
//           addr.postalCode,
//           addr.country,
//         ]
//           .filter(Boolean)
//           .join(", ");

//         setAddress(
//           fullAddress ||
//             `${addr.city || ""}, ${addr.region || ""}, ${addr.country || ""}`
//         );
//       } else {
//         setAddress(`Lat: ${latitude.toFixed(6)}, Lng: ${longitude.toFixed(6)}`);
//       }
//     } catch (error) {
//       console.log("Geocoding error:", error);
//       // Fallback to coordinates if geocoding fails
//       setAddress(`Lat: ${latitude.toFixed(6)}, Lng: ${longitude.toFixed(6)}`);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Confirm and use the selected location
//   const confirmSelection = async () => {
//     if (selectedLocation) {
//       const locationData = {
//         latitude: selectedLocation.latitude,
//         longitude: selectedLocation.longitude,
//         address: address,
//       };
//       await SaveAddress(
//         locationData.latitude,
//         locationData.longitude,
//         locationData.address
//       );
//       router.back();
//     }
//   };

//   // Reset to current location
//   const resetToCurrentLocation = async () => {
//     if (currentLocation) {
//       setSelectedLocation({
//         latitude: currentLocation.latitude,
//         longitude: currentLocation.longitude,
//       });
//       await getAddressFromCoordinates(
//         currentLocation.latitude,
//         currentLocation.longitude
//       );
//     } else {
//       getCurrentLocation();
//     }
//   };

//   if (initialLoading) {
//     return (
//       <View style={styles.loadingContainer}>
//         <ActivityIndicator size="large" color="#007AFF" />
//         <Text style={styles.loadingText}>Getting your location...</Text>
//       </View>
//     );
//   }

//   return (
//     <View style={styles.container}>
//       <CustomHeader title={"Select Address"} />
//       <MapView
//         style={styles.map}
//         initialRegion={currentLocation || defaultLocation}
//         onPress={handleMapPress}
//         onMapReady={() => setMapReady(true)}
//         showsUserLocation={true}
//         showsMyLocationButton={false}
//         loadingEnabled={true}
//       >
//         {/* Selected/Draggable location marker */}
//         {selectedLocation && (
//           <Marker
//             coordinate={selectedLocation}
//             title="Selected Location"
//             description={address}
//             draggable={true}
//             onDragEnd={handleMarkerDragEnd}
//             pinColor="red"
//           />
//         )}
//       </MapView>

//       {/* Control buttons */}
//       <View style={styles.controlsContainer}>
//         <TouchableOpacity
//           style={styles.locationButton}
//           onPress={resetToCurrentLocation}
//         >
//           <Text style={styles.locationButtonText}>📍 My Location</Text>
//         </TouchableOpacity>
//       </View>

//       {/* Address display and confirm button */}
//       <View style={styles.bottomContainer}>
//         {loading && (
//           <View style={styles.loadingRow}>
//             <ActivityIndicator size="small" color="#007AFF" />
//             <Text style={styles.loadingText}>Getting address...</Text>
//           </View>
//         )}

//         {selectedLocation && !loading && (
//           <View style={styles.addressContainer}>
//             <Text style={styles.addressLabel}>Selected Address:</Text>
//             <Text style={styles.addressText}>{address}</Text>
//             <Text style={styles.coordinatesText}>
//               Lat: {selectedLocation.latitude.toFixed(6)}, Lng:{" "}
//               {selectedLocation.longitude.toFixed(6)}
//             </Text>
//           </View>
//         )}

//         {selectedLocation && (
//           <TouchableOpacity
//             style={styles.confirmButton}
//             onPress={confirmSelection}
//           >
//             <Text style={styles.confirmButtonText}>Confirm Location</Text>
//           </TouchableOpacity>
//         )}

//         {!selectedLocation && mapReady && (
//           <View style={styles.instructionContainer}>
//             <Text style={styles.instructionText}>
//               Drag the red marker or tap anywhere on the map to select a
//               location
//             </Text>
//           </View>
//         )}
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#f8f8ff",
//   },
//   map: {
//     flex: 1,
//     backgroundColor: "#f8f8ff",
//     marginTop: 10,
//   },
//   loadingContainer: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: "#f5f5f5",
//   },
//   controlsContainer: {
//     position: "absolute",
//     top: 50,
//     right: 20,
//     zIndex: 1,
//   },
//   locationButton: {
//     backgroundColor: "white",
//     paddingHorizontal: 15,
//     paddingVertical: 10,
//     borderRadius: 25,
//     shadowColor: "#000",
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },
//     shadowOpacity: 0.25,
//     shadowRadius: 3.84,
//     elevation: 5,
//   },
//   locationButtonText: {
//     fontSize: 14,
//     fontWeight: "500",
//     color: "#007AFF",
//   },
//   bottomContainer: {
//     backgroundColor: "white",
//     padding: 20,
//     borderTopWidth: 1,
//     borderTopColor: "#E0E0E0",
//     maxHeight: "40%",
//   },
//   loadingRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     paddingVertical: 10,
//   },
//   loadingText: {
//     marginLeft: 10,
//     fontSize: 16,
//     color: "#666",
//   },
//   addressContainer: {
//     marginBottom: 15,
//   },
//   addressLabel: {
//     fontSize: 16,
//     fontWeight: "bold",
//     color: "#333",
//     marginBottom: 5,
//   },
//   addressText: {
//     fontSize: 14,
//     color: "#666",
//     lineHeight: 20,
//   },
//   coordinatesText: {
//     fontSize: 12,
//     color: "#999",
//     marginTop: 5,
//   },
//   confirmButton: {
//     backgroundColor: "#5F47FF",
//     paddingVertical: 15,
//     borderRadius: 8,
//     alignItems: "center",
//   },
//   confirmButtonText: {
//     color: "white",
//     fontSize: 16,
//     fontWeight: "bold",
//   },
//   instructionContainer: {
//     alignItems: "center",
//     paddingVertical: 10,
//   },
//   instructionText: {
//     fontSize: 14,
//     color: "#666",
//     textAlign: "center",
//     lineHeight: 20,
//   },
// });

import { StyleSheet, View } from "react-native";
import MapView from "react-native-maps";

export default function App() {
  return (
    <View style={styles.container}>
      <MapView style={styles.map} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: "100%",
    height: "100%",
  },
});
