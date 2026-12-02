import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScreenBackground } from '../components/ScreenBackground';
import { CheckerPlaceholder } from '../components/CheckerPlaceholder';
import { PrimaryButton } from '../components/PrimaryButton';
import { theme } from '../theme';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'ProfileView'>;

export function ProfileViewScreen({ navigation, route }: Props) {
  const { profile } = route.params;

  return (
    <ScreenBackground>
      <View style={styles.topBar}>
        <PrimaryButton label="Back" onPress={() => navigation.goBack()} />
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          {profile.avatarImage ? (
            <Image source={profile.avatarImage} style={styles.avatarImg} />
          ) : (
            <CheckerPlaceholder size={100} circle />
          )}
          <View style={styles.nameCol}>
            <Text style={styles.name}>{profile.name}</Text>
            <Text style={styles.catchphrase}>{profile.catchphrase}</Text>
          </View>
        </View>

        <Text style={styles.bioText}>{profile.bio}</Text>
      </ScrollView>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  topBar: {
    paddingHorizontal: 28,
    paddingTop: 14,
    alignItems: 'flex-start',
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 40,
    gap: 24,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  avatarImg: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  nameCol: {
    flex: 1,
    gap: 8,
  },
  name: {
    fontSize: theme.typography.xl,
    fontWeight: '400',
    color: theme.colors.textPrimary,
  },
  catchphrase: {
    fontSize: theme.typography.md,
    color: theme.colors.textPrimary,
  },
  bioText: {
    fontSize: theme.typography.md,
    color: theme.colors.textPrimary,
    lineHeight: 22,
  },
});
