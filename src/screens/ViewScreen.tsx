import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, Alert } from 'react-native';
import { baseStyles, viewScreenStyles } from '../styles/styles';
import { PersonalInfo } from '../types/PersonalInfo';
import { MaterialIcons } from '@expo/vector-icons';

interface ViewScreenProps {
  personalInfoList: PersonalInfo[];
  onShowModal: (info: PersonalInfo) => void;
  onDelete: (id: string) => void;
  onEdit: (info: PersonalInfo) => void;
}

export const ViewScreen: React.FC<ViewScreenProps> = ({
  personalInfoList,
  onShowModal,
  onDelete,
  onEdit,
}) => {
  const handleDelete = (info: PersonalInfo) => {
    Alert.alert(
      'Delete Record',
      `Are you sure you want to delete ${info.firstName} ${info.lastName}'s record?`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          onPress: () => onDelete(info.id),
          style: 'destructive',
        },
      ],
      { cancelable: true }
    );
  };

  return (
    <ScrollView style={baseStyles.container}>
      <Text style={baseStyles.title}>Saved Records</Text>
      {personalInfoList.length === 0 ? (
        <View style={viewScreenStyles.emptyState}>
          <Text style={viewScreenStyles.emptyStateText}>No records saved yet.</Text>
        </View>
      ) : (
        personalInfoList.map((info) => (
          <TouchableOpacity
            key={info.id}
            style={viewScreenStyles.infoCard}
            onPress={() => onShowModal(info)}
            activeOpacity={0.85}
          >
            <View style={viewScreenStyles.rowContainer}>
              {info.picture ? (
                <Image
                  source={{ uri: info.picture }}
                  style={viewScreenStyles.profileImage}
                />
              ) : null}
              <View style={viewScreenStyles.textContainer}>
                <Text
                  style={viewScreenStyles.infoSectionTitle}
                  numberOfLines={1}
                  ellipsizeMode="tail"
                >
                  {info.firstName} {info.lastName}
                </Text>
                <Text
                  style={viewScreenStyles.infoValue}
                  numberOfLines={1}
                  ellipsizeMode="tail"
                >
                  {info.email}
                </Text>
              </View>
            </View>
            <View style={viewScreenStyles.actionsContainer}>
              <TouchableOpacity
                onPress={(e) => {
                  e.stopPropagation?.();
                  onEdit(info);
                }}
                style={viewScreenStyles.editButton}
              >
                <MaterialIcons name="edit" size={16} color="#007bff" />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={(e) => {
                  e.stopPropagation?.();
                  handleDelete(info);
                }}
                style={viewScreenStyles.deleteButton}
              >
                <MaterialIcons name="delete" size={16} color="#dc3545" />
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))
      )}
    </ScrollView>
  );
};