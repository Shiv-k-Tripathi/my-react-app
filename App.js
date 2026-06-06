/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import React, { useEffect, useState } from "react";
import { View, Text, TextInput, Pressable, FlatList, StyleSheet } from "react-native";
import io from "socket.io-client";
import axios from "axios";
import { Picker } from "@react-native-picker/picker";
const api = axios.create({ baseURL: 'http://127.0.0.1:3002' });
// const socket = io("http://127.0.0.1:3002");
const socket = io("http://192.168.1.145:3002");

export default function App() {
  const [alerts, setAlerts] = useState([]);
  const [deviceId, setDeviceId] = useState("device-1");
  const [type, setType] = useState("temperature");
  const [value, setValue] = useState("");

  useEffect(() => {
    const handleAlert = (alert) => {
      console.log("::::alert", alert);
      setAlerts((prev) => [alert, ...prev]);
    };

    socket.on("alert", handleAlert);

    return () => socket.off("alert", handleAlert);
  }, []);

  const sendEvent = async () => {
    console.log('sendEvent ::')
    // try {
    // await axios.post("http://127.0.0.1:3002/events", {
    //   deviceId,
    //   type,
    //   value: Number(value),
    // });

    //   setValue("");
    // } catch (err) {
    //   console.log("Error sending event:", err);
    // }
    try {
      await axios.post("http://192.168.1.145:3002/events", {
        deviceId,
        type,
        value: Number(value),
      });
    } catch (error) {
      console.log("error.message", error.message);
      console.log("error.code", error.code);
      console.log("error.response", error.response);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>IoT Event Tester</Text>

      {/* FORM */}
      <View style={styles.card}>
        <Text style={styles.heading}>Send Test Event</Text>

        <TextInput
          style={styles.input}
          value={deviceId}
          onChangeText={setDeviceId}
          placeholder="Device ID"
        />

        {/* <TextInput
          style={styles.input}
          value={type}
          onChangeText={setType}
          placeholder="Type (temperature/vibration/heartbeat)"
        /> */}
        <View
          style={{
            borderWidth: 1,
            borderColor: "#1a0707",
            borderRadius: 5,
          }}
        >
          <Picker
            selectedValue={type}
            value={type}
            onValueChange={(itemValue) => {
              console.log(itemValue);
              setType(itemValue);
            }}
            dropdownIconColor="#000"
            style={{
              height: 50,
            }}
          >
            <Picker.Item label="Select Type..." value={null} />
            <Picker.Item label="Temperature" value="temperature" />
            <Picker.Item label="Vibration" value="vibration" />
            <Picker.Item label="Heartbeat" value="heartbeat" />
          </Picker>
        </View>


        <TextInput
          style={styles.input}
          value={value}
          onChangeText={setValue}
          placeholder="Value"
          keyboardType="numeric"
        />

        <Pressable style={styles.button} onPress={sendEvent}>
          <Text style={styles.buttonText}>Send</Text>
        </Pressable>
      </View>

      {/* ALERTS */}
      <View style={styles.card}>
        <Text style={styles.heading}>Live Alerts</Text>

        {alerts.length === 0 ? (
          <Text>No alerts yet...</Text>
        ) : (
          <FlatList
            data={alerts}
            keyExtractor={(_, index) => index.toString()}
            renderItem={({ item }) => (
              <View style={styles.alertBox}>
                <Text style={{ fontWeight: "bold" }}>{item.deviceId}</Text>
                <Text>{item.message}</Text>
              </View>
            )}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    marginTop: '9%',
    flex: 1,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 16,
  },
  card: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
  },
  heading: {
    fontSize: 18,
    marginBottom: 10,
    fontWeight: "600",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 6,
    marginTop: 10
  },
  button: {
    backgroundColor: "#007bff",
    padding: 12,
    borderRadius: 6,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  alertBox: {
    padding: 10,
    marginBottom: 10,
    backgroundColor: "#fff3cd",
    borderRadius: 6,
  },
});