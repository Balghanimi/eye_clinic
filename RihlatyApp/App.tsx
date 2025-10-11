import React, { useState, useEffect } from 'react';
import { supabase } from './lib/supabase';
import AuthScreen from './Auth';
import AccountScreen from './Account';
import { Session } from '@supabase/supabase-js';
import { View } from 'react-native';

export default function App() {
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });
  }, []);

  return (
    <View style={{ flex: 1 }}>
      {session && session.user ? (
        <AccountScreen key={session.user.id} session={session} />
      ) : (
        <AuthScreen />
      )}
    </View>
  );
}