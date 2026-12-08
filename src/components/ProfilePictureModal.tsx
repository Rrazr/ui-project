import React from 'react';
import {
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { PROFILE_AVATAR_OPTIONS } from '../mockData';
import { theme } from '../theme';
import { PrimaryButton } from './PrimaryButton';

interface ProfilePictureModalProps {
  visible: boolean;
  title?: string;
  selectedId: string | null;
  onSelect: (avatarId: string) => void;
  onClose: () => void;
}

export function ProfilePictureModal({
  visible,
  title = 'Select Image',
  selectedId,
  onSelect,
  onClose,
}: ProfilePictureModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <Text style={styles.title}>{title}</Text>
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.row}
            showsVerticalScrollIndicator={false}
          >
            {PROFILE_AVATAR_OPTIONS.map((option) => {
              const isSelected = selectedId === option.id;
              return (
                <TouchableOpacity
                  key={option.id}
                  activeOpacity={0.8}
                  onPress={() => {
                    onSelect(option.id);
                    onClose();
                  }}
                  style={styles.option}
                >
                  <Image
                    source={option.image}
                    style={[
                      styles.avatar,
                      isSelected && styles.avatarSelected,
                    ]}
                    resizeMode="cover"
                  />
                </TouchableOpacity>
              );
            })}
          </ScrollView>
          <PrimaryButton label="Cancel" onPress={onClose} style={styles.cancelBtn} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.78)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  card: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.card - 4,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    padding: 20,
    alignItems: 'center',
    gap: 20,
  },
  title: {
    fontSize: theme.typography.lg,
    fontWeight: '600',
    color: theme.colors.textPrimary,
  },
  scroll: {
    width: '100%',
    maxHeight: 360,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: '100%',
    gap: 8,
  },
  option: {
    width: '31.5%',
    aspectRatio: 1,
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  avatarSelected: {
    borderWidth: 3,
    borderColor: theme.colors.primary,
  },
  cancelBtn: {
    minWidth: 140,
  },
});
