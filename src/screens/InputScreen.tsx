import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, Image, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import * as ImagePicker from 'expo-image-picker';
import { MaterialIcons } from '@expo/vector-icons';

import { baseStyles, inputScreenStyles, colors } from '../styles/styles';
import { PersonalInfo } from '../types/PersonalInfo';
import { clearPersonalInfo } from '../utils/storage';

interface InputScreenProps {
  formData: PersonalInfo;
  onUpdateField: (field: keyof PersonalInfo, value: string) => void;
  onSaveSuccess: (data: PersonalInfo) => void;
  onClearSuccess: () => void;
  editMode?: boolean;
}

export const InputScreen: React.FC<InputScreenProps> = ({
  formData,
  onUpdateField,
  onSaveSuccess,
  onClearSuccess,
  editMode,
}) => {
  const [errors, setErrors] = useState<Partial<Record<keyof PersonalInfo, string>>>({});
  const [showDatePicker, setShowDatePicker] = useState(false);

  const validateForm = () => {
    const newErrors: Partial<Record<keyof PersonalInfo, string>> = {};
    
    if (!formData.firstName?.trim()) {
      newErrors.firstName = 'First name is required';
    }
    if (!formData.lastName?.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    if (!formData.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.phone?.trim()) {
      newErrors.phone = 'Phone number is required';
    }
    if (!formData.address?.trim()) {
      newErrors.address = 'Address is required';
    }
    if (!formData.emergencyContact?.trim()) {
      newErrors.emergencyContact = 'Emergency contact name is required';
    }
    if (!formData.emergencyPhone?.trim()) {
      newErrors.emergencyPhone = 'Emergency contact phone is required';
    }
    if (!formData.dateOfBirth?.trim()) {
      newErrors.dateOfBirth = 'Date of birth is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (validateForm()) {
      onSaveSuccess(formData);
      Alert.alert('Success', editMode ? 'Personal information updated!' : 'Personal information saved successfully!');
    } else {
      Alert.alert('Error', 'Please fill in all required fields correctly');
    }
  };

  const handleClear = () => {
    Alert.alert(
      'Clear Information',
      'Are you sure you want to clear all personal information?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            await clearPersonalInfo();
            onClearSuccess();
            Alert.alert('Success', 'Personal information cleared!');
          },
        },
      ]
    );
  };

  const handleChoosePhoto = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert('Permission Denied', 'You need to grant permission to access the photo library.');
      return;
    }

    const pickerResult = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!pickerResult.canceled) {
      onUpdateField('picture', pickerResult.assets[0].uri);
    }
  };

  const handleDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === 'ios'); // Keep open on iOS, close on Android
    
    if (event.type === 'set' && selectedDate) { // Only update if date was actually set
      const formattedDate = selectedDate.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      });
      onUpdateField('dateOfBirth', formattedDate);
    }
  };

  const renderInput = (
    field: keyof PersonalInfo,
    label: string,
    placeholder: string,
    options?: {
      multiline?: boolean;
      keyboardType?: 'default' | 'email-address' | 'phone-pad';
      autoCapitalize?: 'none' | 'sentences';
    }
  ) => (
    <View style={inputScreenStyles.inputGroup}>
      <Text style={inputScreenStyles.label}>{label}</Text>
      <TextInput
        style={[
          inputScreenStyles.input,
          options?.multiline && inputScreenStyles.multilineInput,
          errors[field] && inputScreenStyles.inputError
        ]}
        value={formData[field] as string}
        onChangeText={(value) => {
          onUpdateField(field, value);
          if (errors[field]) {
            setErrors({ ...errors, [field]: undefined });
          }
        }}
        placeholder={placeholder}
        multiline={options?.multiline}
        keyboardType={options?.keyboardType || 'default'}
        autoCapitalize={options?.autoCapitalize || 'sentences'}
      />
      {errors[field] && (
        <Text style={inputScreenStyles.errorText}>{errors[field]}</Text>
      )}
    </View>
  );

  const renderDatePicker = (field: keyof PersonalInfo, label: string) => (
    <View style={inputScreenStyles.inputGroup}>
      <Text style={inputScreenStyles.label}>{label}</Text>
      <TouchableOpacity
        style={[
          inputScreenStyles.input,
          errors[field] && inputScreenStyles.inputError,
          inputScreenStyles.dateInput
        ]}
        onPress={() => setShowDatePicker(true)}
      >
        <Text style={[
          inputScreenStyles.dateText,
          !formData[field] && inputScreenStyles.placeholderText
        ]}>
          {formData[field] || 'Select date of birth'}
        </Text>
        <MaterialIcons name="calendar-today" size={24} color={colors.text.secondary} />
      </TouchableOpacity>
      {errors[field] && (
        <Text style={inputScreenStyles.errorText}>{errors[field]}</Text>
      )}
      {showDatePicker && (
        <DateTimePicker
          testID="dateOfBirthPicker"
          value={formData.dateOfBirth 
            ? new Date(formData.dateOfBirth.split('/').reverse().join('-')) 
            : new Date()
          }
          mode="date"
          is24Hour={true}
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={handleDateChange}
          maximumDate={new Date()}
        />
      )}
    </View>
  );

  return (
    <ScrollView style={baseStyles.container}>
      {/* Profile Picture Section */}
      <View style={inputScreenStyles.section}>
        <View style={inputScreenStyles.sectionHeader}>
          <MaterialIcons name="photo-camera" size={24} style={inputScreenStyles.sectionIcon} />
          <Text style={inputScreenStyles.sectionTitle}>Profile Picture</Text>
        </View>
        
        <TouchableOpacity 
          style={inputScreenStyles.uploadButton} 
          onPress={handleChoosePhoto}
        >
          <MaterialIcons name="add-photo-alternate" size={24} color={colors.surface} />
          <Text style={inputScreenStyles.uploadButtonText}>Choose Photo</Text>
        </TouchableOpacity>
        
        {formData.picture ? (
          <Image 
            source={{ uri: formData.picture }} 
            style={inputScreenStyles.profileImage}
          />
        ) : null}
      </View>

      {/* Personal Information Section */}
      <View style={inputScreenStyles.section}>
        <View style={inputScreenStyles.sectionHeader}>
          <MaterialIcons name="person" size={24} style={inputScreenStyles.sectionIcon} />
          <Text style={inputScreenStyles.sectionTitle}>Personal Information</Text>
        </View>
        
        {renderInput('firstName', 'First Name', 'Enter your first name')}
        {renderInput('lastName', 'Last Name', 'Enter your last name')}
        {renderDatePicker('dateOfBirth', 'Date of Birth')}
      </View>

      {/* Contact Information Section */}
      <View style={inputScreenStyles.section}>
        <View style={inputScreenStyles.sectionHeader}>
          <MaterialIcons name="contact-phone" size={24} style={inputScreenStyles.sectionIcon} />
          <Text style={inputScreenStyles.sectionTitle}>Contact Information</Text>
        </View>
        
        {renderInput('email', 'Email', 'Enter your email', {
          keyboardType: 'email-address',
          autoCapitalize: 'none'
        })}
        {renderInput('phone', 'Phone Number', 'Enter your phone number', {
          keyboardType: 'phone-pad'
        })}
      </View>

      {/* Address Section */}
      <View style={inputScreenStyles.section}>
        <View style={inputScreenStyles.sectionHeader}>
          <MaterialIcons name="location-on" size={24} style={inputScreenStyles.sectionIcon} />
          <Text style={inputScreenStyles.sectionTitle}>Address Information</Text>
        </View>
        
        {renderInput('address', 'Address', 'Enter your address', { multiline: true })}
      </View>

      {/* Additional Information Section */}
      <View style={inputScreenStyles.section}>
        <View style={inputScreenStyles.sectionHeader}>
          <MaterialIcons name="work" size={24} style={inputScreenStyles.sectionIcon} />
          <Text style={inputScreenStyles.sectionTitle}>Additional Information</Text>
        </View>
        
        {renderInput('occupation', 'Occupation', 'Enter your occupation')}
        {renderInput('company', 'Company', 'Enter your company name')}
      </View>

      {/* Emergency Contact Section */}
      <View style={inputScreenStyles.section}>
        <View style={inputScreenStyles.sectionHeader}>
          <MaterialIcons name="emergency" size={24} style={inputScreenStyles.sectionIcon} />
          <Text style={inputScreenStyles.sectionTitle}>Emergency Contact</Text>
        </View>
        
        {renderInput('emergencyContact', 'Emergency Contact Name', 'Enter emergency contact name')}
        {renderInput('emergencyPhone', 'Emergency Contact Phone', 'Enter emergency contact phone', {
          keyboardType: 'phone-pad'
        })}
      </View>

      {/* Action Buttons */}
      <View style={inputScreenStyles.actionsContainer}>
        <TouchableOpacity 
          style={inputScreenStyles.saveButton} 
          onPress={handleSave}
        >
          <MaterialIcons name="save" size={24} color={colors.surface} />
          <Text style={inputScreenStyles.saveButtonText}>
            {editMode ? 'Update Information' : 'Save Information'}
          </Text>
        </TouchableOpacity>

        {!editMode && (
          <TouchableOpacity 
            style={inputScreenStyles.clearButton} 
            onPress={handleClear}
          >
            <MaterialIcons name="delete-outline" size={24} color={colors.surface} />
            <Text style={inputScreenStyles.clearButtonText}>Clear All Data</Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
};