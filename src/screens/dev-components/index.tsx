import { Redirect, useRouter } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { ScrollView, Text, View } from 'react-native';

import BackAndTitleBar from '@/components/BackAndTitleBar';
import BrandLockup from '@/components/BrandLockup';
import Button from '@/components/Button';
import CompletedToggle from '@/components/CompletedToggle';
import EmptyState from '@/components/EmptyState';
import FloatingAddButton from '@/components/FloatingAddButton';
import HeroArtworkOutline from '@/components/HeroArtworkOutline';
import HeroCard from '@/components/HeroCard';
import ItemCard from '@/components/ItemCard';
import ItemCategoryChip from '@/components/ItemCategoryChip';
import ItineraryCategoryChip from '@/components/ItineraryCategoryChip';
import ItineraryEntryCard from '@/components/ItineraryEntryCard';
import LoadingCard from '@/components/LoadingCard';
import OrbitArtwork from '@/components/OrbitArtwork';
import ProgressMeter from '@/components/ProgressMeter';
import TextInput from '@/components/TextInput';
import TicketLogo from '@/components/TicketLogo';
import { accentGradient } from '@/constants';
import { itemCategories, itineraryCategories } from '@/constants/categories';

import { styles } from './devComponents.styles';

// TEMPORARY: shows every shared component so Erica can compare them with Figma.
// Delete this screen, src/app/dev, and this folder before release.
export default function DevComponents() {
  const router = useRouter();
  const [text, setText] = useState('');
  const [done, setDone] = useState(false);
  const [itemChip, setItemChip] = useState<string>('All');
  const [entryChip, setEntryChip] = useState<string>('All');

  if (!__DEV__) return <Redirect href="/" />;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <BackAndTitleBar label="Component gallery" onBack={() => router.back()} />
      <BackAndTitleBar label="Orange bar (Add and Edit item)" color="orange" onBack={() => router.back()} />

      <Section title="Brand">
        <BrandLockup />
        <View style={styles.row}>
          <TicketLogo size={72} />
          <OrbitArtwork size={120} />
          <HeroArtworkOutline size={96} />
        </View>
      </Section>

      <Section title="Hero cards">
        <HeroCard layout="passport" eyebrow="01 / NEW PASSPORT" title="Make it" accentTitle="happen." motto="SAY YES TO THE DETOUR." />
        <HeroCard
          layout="home"
          eyebrow="01 / THE SOMEDAY FILE"
          title="Okay, what’s next?"
          motto="Places to go. Things to do. Stories to tell."
        />
        <HeroCard layout="item" color="cyan" category="Places" status="ON THE LIST" title={'See Kyoto\nin spring'} motto="BECAUSE WHY NOT?" />
        <HeroCard layout="item" color="green" category="Attractions" status="ON THE LIST" title={'Explore Gardens\nby the Bay'} motto="BECAUSE WHY NOT?" />
        <HeroCard layout="item" color="orange" category="Events" status="ON THE LIST" title={'Dance at a\ndesert festival'} motto="BECAUSE WHY NOT?" />
        <HeroCard layout="item" color="pink" category="Experiences" status="ON THE LIST" title={'Learn to\nsurf'} motto="BECAUSE WHY NOT?" />
        <HeroCard
          layout="completed"
          category="Experiences"
          status="✦  COMPLETED"
          title={'Take a hot-air\n'}
          accentTitle="balloon ride"
          motto="YOU DID THE THING."
        />
      </Section>

      <Section title="Buttons">
        {(Object.keys(accentGradient) as (keyof typeof accentGradient)[]).map((c) => (
          <View key={c} style={styles.section}>
            <Button label={`Primary ${c}`} color={c} />
            <Button label={`Secondary ${c}`} kind="secondary" color={c} />
            <Button label={`Text ${c}`} kind="text" color={c} />
          </View>
        ))}
        <Button label="Abort Mission" kind="danger" />
        <Button label="Disabled" disabled />
        <View style={styles.row}>
          {(Object.keys(accentGradient) as (keyof typeof accentGradient)[]).map((c) => (
            <FloatingAddButton key={c} color={c} label={c} />
          ))}
        </View>
      </Section>

      <Section title="Inputs">
        <TextInput label="MISSION NAME *" value={text} onChangeText={setText} placeholder="Mission Name?" />
        <TextInput label="MISSION NAME *" value="" onChangeText={() => {}} error="Every mission needs a name." />
        <TextInput label="NOTES" value="" onChangeText={() => {}} placeholder="What’s the story behind this one?" multiline />
        <TextInput label="PASSWORD" value="secret" onChangeText={() => {}} password />
        <CompletedToggle value={done} onValueChange={setDone} />
      </Section>

      <Section title="Chips">
        <View style={styles.row}>
          {(['All', ...itemCategories] as const).map((c) => (
            <ItemCategoryChip key={c} category={c} selected={itemChip === c} onPress={() => setItemChip(c)} />
          ))}
        </View>
        <View style={styles.row}>
          {(['All', ...itineraryCategories] as const).map((c) => (
            <ItineraryCategoryChip key={c} category={c} selected={entryChip === c} onPress={() => setEntryChip(c)} />
          ))}
        </View>
      </Section>

      <Section title="Progress">
        <ProgressMeter done={1} total={4} />
        <ProgressMeter done={0} total={0} />
        <ProgressMeter done={0} total={0} loading />
      </Section>

      <Section title="Item cards">
        <ItemCard category="Places" title="Walk the Camino de Santiago" />
        <ItemCard category="Attractions" title="See the northern lights" progress={{ done: 1, total: 3 }} />
        <ItemCard category="Events" title="Go to a music festival" />
        <ItemCard category="Experiences" title="Learn to surf" completed progress={{ done: 3, total: 3 }} />
      </Section>

      <Section title="Itinerary entries">
        <ItineraryEntryCard category="Places" title="Old town square" order={1} />
        <ItineraryEntryCard category="Attractions" title="Castle tour" order={2} done />
        <ItineraryEntryCard category="Dining" title="Late dinner by the river" order={3} />
        <ItineraryEntryCard category="Events" title="Night market" order={4} done />
      </Section>

      <Section title="Empty and loading">
        <EmptyState />
        <LoadingCard />
      </Section>
    </ScrollView>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title.toUpperCase()}</Text>
      {children}
    </View>
  );
}
