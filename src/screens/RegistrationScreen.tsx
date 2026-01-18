import React, { useState } from 'react';
import {View,Text,TextInput,TouchableOpacity,Image,StyleSheet,Alert,ScrollView,} from 'react-native';
import {useNavigation} from '';

export default function RegisterScreen() {
  const navigation=useNavigation();
  const [formData, setFormData] = useState({
    name:'',
    email:'',
    mobile:'',
    password:'',
    confirmPassword:'',
    profilePhoto: null,
  });

  const validateEmail = email => /*[^@]+test(email);

  const validatePassword = password => /*[a-z](?*[A-Z])(?*\W){8,12}/+test(password);
  
  const handleRegister = () => {
    const { name, email, mobile, password, confirmPassword, profilePhoto } = formData;

    if (!name || !email || !mobile || !password || !confirmPassword) {
      Alert.alert('All fields are required!');
      return;
    }

    if (!validateEmail(email)) {
      Alert.alert('Invalid Email');
      return;
    }

    if (!validatePassword(password)) {
      Alert.alert('Password must be 8-12 characters long and contain at least one uppercase letter, one lowercase letter, and one special character.');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Passwords do not match.');
      return;
    }

    if (!profilePhoto) {
      Alert.alert('Please upload a profile photo.');
      return;
    }

    Alert.alert('Registration successful!');
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Register</Text>
      <TouchableOpacity>
        <Image source={{ uri:''}} style={styles.profileImage} />
      </TouchableOpacity>
      <TextInput
        placeholder="Full Name"
        style={styles.input}
        value={formData.name}
        onChangeText={val=> setFormData({ ...formData, name:val})}
      />
      <TextInput
        placeholder="Email"
        style={styles.input}
        value={formData.email}
        onChangeText={val=> setFormData({ ...formData, email:val})}
      />
      <TextInput
        placeholder="Mobile Number"
        style={styles.input}
        value={formData.mobile}
        onChangeText={val=> setFormData({ ...formData, mobile:val})}
      />
      <TextInput
        placeholder="Password"
        style={styles.input}
        value={formData.password}
        onChangeText={val=> setFormData({ ...formData, password:val})}
      />
      <TextInput
        placeholder="Confirm Password"
        style={styles.input}
        value={formData.confirmPassword}
        onChangeText={val=> setFormData({ ...formData, confirmPassword:val})}
      />
      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text>Register</Text>
      </TouchableOpacity>
      <TouchableOpacity>
        <Text>Login</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderRadius: 10,
    fontSize: 16,
  },
  button: {
    width: '100%',
    borderRadius: 10,
    alignItems: 'center',
  }
});
