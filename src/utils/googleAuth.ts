// googleAuth.ts
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';

// Configure Google Sign-In
GoogleSignin.configure({
  webClientId: '1059176435150-nssl21r3ns0ijl027balbq49kn720lfs.apps.googleusercontent.com', // Replace with your web client ID from Firebase
});

export async function onGoogleButtonPress(): Promise<FirebaseAuthTypes.UserCredential | null> {
  try {
    // Sign in with Google
    const { idToken } = await GoogleSignin.signIn();

    // Create a Firebase credential with the Google token
    const googleCredential = auth.GoogleAuthProvider.credential(idToken);

    // Sign in with the credential
    return auth().signInWithCredential(googleCredential);
  } catch (error) {
    console.error('Google sign-in error:', error);
    return null;
  }
}
