import React from 'react';
import { View } from 'react-native';
import { Auth } from '@supabase/auth-ui-react';
import { ThemeSupa } from '@supabase/auth-ui-shared';
import { supabase } from './lib/supabase';

export default function AuthScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 16, backgroundColor: '#fff' }}>
      <Auth
        supabaseClient={supabase}
        appearance={{ theme: ThemeSupa }}
        providers={[]}
      />
    </View>
  );
}