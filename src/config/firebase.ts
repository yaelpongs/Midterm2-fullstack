import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, updateDoc, deleteDoc, getDocs, doc } from 'firebase/firestore';
import { PersonalInfo } from '../types/PersonalInfo';

const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "your-messaging-sender-id",
  appId: "your-app-id"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

const COLLECTION_NAME = 'personalInfo';

export const FirebaseService = {
  // Create new record
  async createPersonalInfo(info: PersonalInfo): Promise<string> {
    try {
      const docRef = await addDoc(collection(db, COLLECTION_NAME), info);
      return docRef.id;
    } catch (error) {
      console.error('Error adding document:', error);
      throw error;
    }
  },

  // Read all records
  async getAllPersonalInfo(): Promise<PersonalInfo[]> {
    try {
      const querySnapshot = await getDocs(collection(db, COLLECTION_NAME));
      return querySnapshot.docs.map(doc => ({
        ...doc.data(),
        id: doc.id,
      } as PersonalInfo));
    } catch (error) {
      console.error('Error getting documents:', error);
      throw error;
    }
  },

  // Update record
  async updatePersonalInfo(id: string, info: Partial<PersonalInfo>): Promise<void> {
    try {
      const docRef = doc(db, COLLECTION_NAME, id);
      await updateDoc(docRef, info);
    } catch (error) {
      console.error('Error updating document:', error);
      throw error;
    }
  },

  // Delete record
  async deletePersonalInfo(id: string): Promise<void> {
    try {
      await deleteDoc(doc(db, COLLECTION_NAME, id));
    } catch (error) {
      console.error('Error deleting document:', error);
      throw error;
    }
  }
};