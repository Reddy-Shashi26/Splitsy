import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  signInWithCredential,
  GoogleAuthProvider
} from 'firebase/auth';
import { auth, db } from './firebase';
import { doc, setDoc } from 'firebase/firestore';
import Constants from 'expo-constants';

let GoogleSignin: any = null;

if (Constants.appOwnership !== 'expo') {
  try {
    GoogleSignin = require('@react-native-google-signin/google-signin').GoogleSignin;
    GoogleSignin.configure({
      webClientId: '512459340354-9jpm8nkn8sqf3qtqfrmrap8unkh7cje9.apps.googleusercontent.com', 
    });
  } catch (error) {
    console.warn('Google Signin failed to init');
  }
} else {
  console.warn('⚠️ RNGoogleSignin is bypassed in Expo Go.');
}

export const AuthService = {
  async register(email: string, pass: string, name: string) {
    const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
    const user = userCredential.user;

    await updateProfile(user, { displayName: name });

    // Store user securely in db if needed
    // await setDoc(doc(db, 'users', user.uid), {
    //   email: user.email,
    //   displayName: name,
    //   createdAt: new Date(),
    // });

    return user;
  },

  async login(email: string, pass: string) {
    const { user } = await signInWithEmailAndPassword(auth, email, pass);
    return user;
  },

  async logout() {
    await signOut(auth);
    try {
      if (GoogleSignin) await GoogleSignin.signOut();
    } catch (e) {
      // Not logged in via Google
    }
  },

  async loginWithGoogle() {
    if (!GoogleSignin) {
      throw new Error('Google Sign-In is unavailable in standard Expo Go. Please log in with email/password to test the design.');
    }
    
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });

    // Get the users ID token
    const { data } = await GoogleSignin.signIn();

    if (!data?.idToken) {
      throw new Error('No ID token from Google');
    }

    // Create a Google credential with the token
    const googleCredential = GoogleAuthProvider.credential(data.idToken);

    // Sign-in the user with the credential
    const userCredential = await signInWithCredential(auth, googleCredential);
    return userCredential.user;
  },

  getCurrentUser() {
    return auth.currentUser;
  }
};
