import {
  GoogleAuthProvider,
  OAuthProvider,
  signInWithPopup,
  setPersistence,
  browserLocalPersistence,
  getAdditionalUserInfo,
  User,
} from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { softbridgeApi } from '@/lib/api';
import { getBrowserMetadata } from '@/lib/utils';

export type OAuthProviderName = 'google' | 'microsoft';

export interface OAuthSignInResult {
  user: User;
  idToken: string;
  isNewUser: boolean;
}

/**
 * Sign in or register using Google or Microsoft via Firebase Auth popup,
 * then sync the account with the SoftBridge backend.
 * Returns null if the user closed/cancelled the popup.
 */
export async function signInWithOAuthProvider(
  providerName: OAuthProviderName
): Promise<OAuthSignInResult | null> {
  const provider =
    providerName === 'google'
      ? new GoogleAuthProvider()
      : new OAuthProvider('microsoft.com');

  provider.setCustomParameters({ prompt: 'select_account' });

  await setPersistence(auth, browserLocalPersistence).catch(() => null);

  let result;
  try {
    result = await signInWithPopup(auth, provider);
  } catch (err: unknown) {
    const code =
      typeof err === 'object' && err && 'code' in err
        ? String((err as { code?: string }).code || '')
        : '';

    if (
      code === 'auth/popup-closed-by-user' ||
      code === 'auth/cancelled-popup-request'
    ) {
      return null;
    }
    if (code === 'auth/account-exists-with-different-credential') {
      throw new Error(
        'An account already exists with this email using a different sign-in method. Please sign in with your original method.'
      );
    }
    if (code === 'auth/popup-blocked') {
      throw new Error(
        'Pop-up was blocked by your browser. Please allow pop-ups and try again.'
      );
    }
    throw new Error(
      `Failed to sign in with ${providerName === 'google' ? 'Google' : 'Microsoft'}. Please try again.`
    );
  }

  const user = result.user;
  const additionalInfo = getAdditionalUserInfo(result);
  const isNewUser = Boolean(additionalInfo?.isNewUser);
  const idToken = await user.getIdToken();
  const meta = await getBrowserMetadata().catch(() => ({ ip: undefined }));
  const timezone =
    typeof Intl !== 'undefined'
      ? Intl.DateTimeFormat().resolvedOptions().timeZone
      : undefined;

  await softbridgeApi
    .oauthSync(idToken, {
      email: user.email,
      name: user.displayName,
      avatar_url: user.photoURL,
      isNewUser,
      ip: meta.ip,
      timezone,
    })
    .catch((err) => console.error('OAuth backend sync failed:', err));

  return { user, idToken, isNewUser };
}
