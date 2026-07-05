import * as admin from 'firebase-admin';

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.applicationDefault(),
  });
}

export const auth: admin.auth.Auth = admin.auth();
export const db: admin.firestore.Firestore = admin.firestore();
export const messaging: admin.messaging.Messaging = admin.messaging();
export const storage: admin.storage.Storage = admin.storage();
