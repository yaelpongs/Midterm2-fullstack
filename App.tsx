import React, { useState, useEffect } from 'react';
import { View, Text, StatusBar, SafeAreaView, Modal, TouchableOpacity, ScrollView, Image } from 'react-native';
import { HomeScreen } from './src/screens/HomeScreen';
import { InputScreen } from './src/screens/InputScreen';
import { ViewScreen } from './src/screens/ViewScreen';
import { TabBar } from './src/components/TabBar';
import { PersonalInfo, initialPersonalInfo } from './src/types/PersonalInfo';
import { loadPersonalInfo, addPersonalInfo, deletePersonalInfo, clearPersonalInfo } from './src/utils/storage';
import { styles, modalStyles, baseStyles } from './src/styles/styles';  // Add baseStyles import

type TabType = 'home' | 'input' | 'view';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [personalInfoList, setPersonalInfoList] = useState<PersonalInfo[]>([]);
  const [formData, setFormData] = useState<PersonalInfo>(initialPersonalInfo);
  const [editMode, setEditMode] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedInfo, setSelectedInfo] = useState<PersonalInfo | null>(null);

  useEffect(() => {
    (async () => {
      const infos = await loadPersonalInfo();
      setPersonalInfoList(infos);
    })();
  }, []);

  const handleUpdateField = (field: keyof PersonalInfo, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveSuccess = async (data: PersonalInfo) => {
    let dataToSave = data;
    if (editMode && formData.id) {
      dataToSave = { ...data, id: formData.id };
    }
    const updatedList = await addPersonalInfo(dataToSave);
    setPersonalInfoList(updatedList);
    setFormData(initialPersonalInfo);
    setEditMode(false);
    setActiveTab('view');
  };

  const handleClearSuccess = async () => {
    await clearPersonalInfo();
    setPersonalInfoList([]);
    setFormData(initialPersonalInfo);
    setEditMode(false);
  };

  const handleDelete = async (id: string) => {
    const updatedList = await deletePersonalInfo(id);
    setPersonalInfoList(updatedList);
    setModalVisible(false);
  };

  const handleShowModal = (info: PersonalInfo) => {
    setSelectedInfo(info);
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    setSelectedInfo(null);
  };

  const handleEdit = (info: PersonalInfo) => {
    setFormData(info);
    setEditMode(true);
    setActiveTab('input');
    setModalVisible(false);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <HomeScreen
            personalInfo={personalInfoList}
            onNavigateToInput={() => {
              setFormData(initialPersonalInfo); // <-- clear fields
              setEditMode(false);               // <-- not editing
              setActiveTab('input');
            }}
          />
        );
      case 'input':
        return (
          <InputScreen
            formData={formData}
            onUpdateField={handleUpdateField}
            onSaveSuccess={handleSaveSuccess}
            onClearSuccess={handleClearSuccess}
            editMode={editMode}
          />
        );
      case 'view':
        return (
          <ViewScreen
            personalInfoList={personalInfoList}
            onShowModal={handleShowModal}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />
        );
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Personal Info</Text>
      </View>
      <View style={styles.content}>{renderContent()}</View>
      <TabBar activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Modal for viewing details */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={handleCloseModal}
      >
        <View style={modalStyles.overlay}>
          <View style={modalStyles.content}>
            <ScrollView>
              <Text style={baseStyles.title}>Personal Info Details</Text>
              {selectedInfo && (
                <>
                  {selectedInfo.picture ? (
                    <View style={modalStyles.imageContainer}>
                      <Image
                        source={{ uri: selectedInfo.picture }}
                        style={modalStyles.image}
                        resizeMode="cover"
                      />
                    </View>
                  ) : null}
                  <Text style={modalStyles.infoLabel}>Name:</Text>
                  <Text style={modalStyles.infoValue}>{selectedInfo.firstName} {selectedInfo.lastName}</Text>
                  <Text style={modalStyles.infoLabel}>Email:</Text>
                  <Text style={modalStyles.infoValue}>{selectedInfo.email}</Text>
                  <Text style={modalStyles.infoLabel}>Phone:</Text>
                  <Text style={modalStyles.infoValue}>{selectedInfo.phone}</Text>
                  <Text style={modalStyles.infoLabel}>Address:</Text>
                  <Text style={modalStyles.infoValue}>{selectedInfo.address}</Text>
                  <Text style={modalStyles.infoLabel}>Date of Birth:</Text>
                  <Text style={modalStyles.infoValue}>{selectedInfo.dateOfBirth}</Text>
                  <Text style={modalStyles.infoLabel}>Occupation:</Text>
                  <Text style={modalStyles.infoValue}>{selectedInfo.occupation}</Text>
                  <Text style={modalStyles.infoLabel}>Company:</Text>
                  <Text style={modalStyles.infoValue}>{selectedInfo.company}</Text>
                  <Text style={modalStyles.infoLabel}>Emergency Contact:</Text>
                  <Text style={modalStyles.infoValue}>{selectedInfo.emergencyContact}</Text>
                  <Text style={modalStyles.infoLabel}>Emergency Phone:</Text>
                  <Text style={modalStyles.infoValue}>{selectedInfo.emergencyPhone}</Text>
                </>
              )}
              <TouchableOpacity
                style={modalStyles.closeButton}
                onPress={handleCloseModal}
              >
                <Text style={modalStyles.closeButtonText}>Close</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}