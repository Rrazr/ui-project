import React, { useCallback, useMemo, useState } from 'react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ScreenBackground } from '../components/ScreenBackground';
import { DeckCardData, SwipeDeck } from '../components/SwipeDeck';
import { useAppState } from '../storage/AppStateContext';
import { RootStackParamList } from '../types';

export function JobMatchScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [deckKey, setDeckKey] = useState(0);

  useFocusEffect(
    useCallback(() => {
      setDeckKey((k) => k + 1);
    }, [])
  );
  const {
    user,
    henchmen,
    jobs,
    likedIds,
    passedIds,
    recordSwipe,
    resetDeck,
  } = useAppState();

  const isEmployer = user.role === 'employer';

  const cards: DeckCardData[] = useMemo(() => {
    const swiped = new Set([...likedIds, ...passedIds]);
    if (isEmployer) {
      return henchmen
        .filter((h) => !swiped.has(h.id))
        .map((h) => ({
          id: h.id,
          title: h.name,
          subtitle: h.tagline,
          bio: h.bio,
          skills: h.skills,
          badge: h.availability,
          meta: 'Henchman for Hire',
          avatarEmoji: h.avatarEmoji,
          avatarImage: h.avatarImage,
          mainImage: h.mainImage,
          accentColor: h.accentColor,
        }));
    }
    return jobs
      .filter((j) => !swiped.has(j.id))
      .map((j) => ({
        id: j.id,
        title: j.title,
        subtitle: j.skills[0] || j.employerName,
        bio: j.description,
        skills: j.skills,
        badge: j.jobType,
        meta: `${j.pay} • Hazard: ${j.hazardLevel}`,
        avatarEmoji: j.avatarEmoji,
        accentColor: j.accentColor,
      }));
  }, [isEmployer, henchmen, jobs, likedIds, passedIds]);

  const handlePressHeader = (card: DeckCardData) => {
    navigation.navigate('ProfileView', {
      profile: {
        id: card.id,
        name: card.title,
        catchphrase: card.subtitle,
        bio: `${card.bio}\n\n${card.meta}`,
        avatarEmoji: card.avatarEmoji,
        avatarImage: card.avatarImage,
        skills: card.skills,
        roleLabel: isEmployer ? 'Henchman Candidate' : 'Villain Job Listing',
      },
    });
  };

  return (
    <ScreenBackground>
      <SwipeDeck
        key={deckKey}
        cards={cards}
        emptyTitle={
          isEmployer ? 'No more henchmen nearby' : 'No more villain gigs left'
        }
        emptySubtitle="Check your Messages for new matches, or reload the deck."
        onSwipe={(card, dir) =>
          recordSwipe(
            card.id,
            dir,
            card.title,
            card.subtitle,
            card.avatarEmoji,
            card.avatarImage
          )
        }
        onPressHeader={handlePressHeader}
        onReset={resetDeck}
      />
    </ScreenBackground>
  );
}
