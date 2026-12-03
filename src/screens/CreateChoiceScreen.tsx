import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScreenBackground } from '../components/ScreenBackground';
import { PrimaryButton } from '../components/PrimaryButton';
import { theme } from '../theme';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'CreateChoice'>;

export function CreateChoiceScreen({ navigation }: Props) {
  return (
    <ScreenBackground>
      <View style={styles.topBar}>
        <PrimaryButton label="Cancel" onPress={() => navigation.goBack()} />
      </View>

      <View style={styles.centerBox}>
        <Text style={styles.question}>What do you want{'\n'}to create?</Text>
        <PrimaryButton
          label="Social Post"
          onPress={() => navigation.navigate('CreatePost')}
          style={styles.choiceBtn}
        />
        <PrimaryButton
          label="Job Listing"
          onPress={() => navigation.navigate('CreateJobListing')}
          style={styles.choiceBtn}
        />
      </View>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  topBar: {
    paddingHorizontal: 20,
    paddingTop: 14,
    alignItems: 'flex-start',
  },
  centerBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    gap: 20,
    paddingBottom: 60,
  },
  question: {
    fontSize: theme.typography.lg,
    fontWeight: '500',
    color: theme.colors.textPrimary,
    textAlign: 'center',
    marginBottom: 8,
  },
  choiceBtn: {
    width: 223,
  },
});
