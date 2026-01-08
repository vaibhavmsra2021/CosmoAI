import React from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface SatisfactionModalProps {
  visible: boolean;
  onClose: () => void;
  onYes: () => void;
  onNo: () => void;
}

export default function SatisfactionModal({ visible, onClose, onYes, onNo }: SatisfactionModalProps) {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        {/* Close Button */}
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Text style={styles.closeButtonText}>✕</Text>
        </TouchableOpacity>

        {/* Modal Content */}
        <View style={styles.modalContent}>
          {/* Glowing Smiley Face */}
          <View style={styles.smileyContainer}>
            <View style={styles.glowEffect}>
              <Text style={styles.smileyFace}>:)</Text>
            </View>
          </View>

          {/* Question */}
          <Text style={styles.question}>
            Do you feel satisfied with the condition of your skin right now?
          </Text>

          {/* Action Buttons */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.yesButton} onPress={onYes}>
              <Text style={styles.yesButtonText}>Yes</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.noButton} onPress={onNo}>
              <Text style={styles.noButtonText}>No</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButton: {
    position: 'absolute',
    top: 100,
    alignSelf: 'center',
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    zIndex: 1,
  },
  closeButtonText: {
    fontSize: 18,
    color: '#333',
    fontWeight: 'bold',
  },
  modalContent: {
    backgroundColor: '#F8F8F8',
    borderRadius: 30,
    padding: 32,
    alignItems: 'center',
    width: '85%',
    maxWidth: 350,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 10,
  },
  smileyContainer: {
    marginBottom: 24,
  },
  glowEffect: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#A259FF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#A259FF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 8,
  },
  smileyFace: {
    fontSize: 32,
    color: '#FFF',
    fontWeight: 'bold',
  },
  question: {
    fontSize: 18,
    color: '#333',
    textAlign: 'center',
    lineHeight: 26,
    marginBottom: 32,
    fontWeight: '500',
  },
  buttonContainer: {
    width: '100%',
    gap: 12,
  },
  yesButton: {
    backgroundColor: '#F0F0FF',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  yesButtonText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '600',
  },
  noButton: {
    backgroundColor: '#FFF',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  noButtonText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '600',
  },
}); 