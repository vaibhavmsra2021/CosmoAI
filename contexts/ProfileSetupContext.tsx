import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useState } from 'react';

// Profile data types
export interface ProfileData {
  profilePicture: string | null;
  gender: 'Male' | 'Female' | 'Other' | '';
  age: number | null;
  skinType: 'Oily' | 'Dry' | 'Combination' | 'Sensitive' | 'Normal' | '';
  skinConcerns: string[];
  skinTone: 'Light' | 'Medium' | 'Dark' | 'Very Dark' | '';
  lifestyle: {
    sleepHours: number | null;
    stressLevel: 'Low' | 'Medium' | 'High' | '';
    exerciseFrequency: 'Never' | 'Rarely' | 'Weekly' | 'Daily' | '';
    diet: 'Vegetarian' | 'Vegan' | 'Omnivore' | 'Keto' | 'Other' | '';
  };
  skincareRoutine: {
    currentProducts: string[];
    budget: 'Low' | 'Medium' | 'High' | '';
    timeAvailable: '5 minutes' | '10 minutes' | '15+ minutes' | '';
  };
  goals: string[];
}

export interface ProfileSetupContextType {
  profileData: ProfileData;
  currentStep: number;
  totalSteps: number;
  updateProfileData: (data: Partial<ProfileData>) => void;
  nextStep: () => void;
  previousStep: () => void;
  goToStep: (step: number) => void;
  saveProfile: () => Promise<boolean>;
  isProfileComplete: boolean;
}

const initialProfileData: ProfileData = {
  profilePicture: null,
  gender: '',
  age: null,
  skinType: '',
  skinConcerns: [],
  skinTone: '',
  lifestyle: {
    sleepHours: null,
    stressLevel: '',
    exerciseFrequency: '',
    diet: '',
  },
  skincareRoutine: {
    currentProducts: [],
    budget: '',
    timeAvailable: '',
  },
  goals: [],
};

const ProfileSetupContext = createContext<ProfileSetupContextType | undefined>(undefined);

interface ProfileSetupProviderProps {
  children: ReactNode;
}

export function ProfileSetupProvider({ children }: ProfileSetupProviderProps) {
  const [profileData, setProfileData] = useState<ProfileData>(initialProfileData);
  const [currentStep, setCurrentStep] = useState(0);
  const totalSteps = 7; // Total number of profile setup steps (including profile picture)

  const updateProfileData = (data: Partial<ProfileData>) => {
    setProfileData(prev => ({ ...prev, ...data }));
  };

  const nextStep = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const previousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const goToStep = (step: number) => {
    if (step >= 0 && step < totalSteps) {
      setCurrentStep(step);
    }
  };

  const saveProfile = async (): Promise<boolean> => {
    try {
      await AsyncStorage.setItem('userProfile', JSON.stringify(profileData));
      return true;
    } catch (error) {
      console.error('Error saving profile:', error);
      return false;
    }
  };

  const isProfileComplete = 
    profileData.gender !== '' &&
    profileData.age !== null &&
    profileData.skinType !== '' &&
    profileData.skinConcerns.length > 0 &&
    profileData.skinTone !== '' &&
    profileData.lifestyle.stressLevel !== '' &&
    profileData.skincareRoutine.budget !== '';

  const value: ProfileSetupContextType = {
    profileData,
    currentStep,
    totalSteps,
    updateProfileData,
    nextStep,
    previousStep,
    goToStep,
    saveProfile,
    isProfileComplete,
  };

  return (
    <ProfileSetupContext.Provider value={value}>
      {children}
    </ProfileSetupContext.Provider>
  );
}

export function useProfileSetup(): ProfileSetupContextType {
  const context = useContext(ProfileSetupContext);
  if (context === undefined) {
    throw new Error('useProfileSetup must be used within a ProfileSetupProvider');
  }
  return context;
}
