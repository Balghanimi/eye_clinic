import React from 'react';
import { View, Text, Button } from 'react-native';
import { supabase } from './lib/supabase';
import { Session } from '@supabase/supabase-js';

export default function AccountScreen({ session }: { session: Session }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 }}>
      <Text style={{ fontSize: 18, marginBottom: 12 }}>Welcome,</Text>
      <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 20 }}>
        {session?.user?.email}
      </Text>
      <Button title="Sign Out" onPress={() => supabase.auth.signOut()} />
    </View>
  );
}