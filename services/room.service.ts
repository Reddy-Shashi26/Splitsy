import { doc, setDoc, getDoc, updateDoc, deleteDoc, arrayUnion, serverTimestamp } from 'firebase/firestore';
import { db, auth } from './firebase';
import { generateRoomId } from '../utils/roomId';
import { Member } from '../utils/settlement';

export const RoomService = {
  async createRoom(name: string, allowMemberDelete = true) {
    const user = auth.currentUser;
    if (!user) throw new Error('Not authenticated');

    const roomId = generateRoomId();
    const roomRef = doc(db, 'rooms', roomId);

    await setDoc(roomRef, {
      name,
      createdBy: user.uid,
      createdAt: serverTimestamp(),
      allowMemberDelete,
      members: {
        [user.uid]: {
          name: user.displayName || 'You',
          email: user.email || '',
          joinedAt: serverTimestamp(),
          isCreator: true,
        }
      }
    });

    return roomId;
  },

  async joinRoom(roomId: string) {
    const user = auth.currentUser;
    if (!user) throw new Error('Not authenticated');

    const roomRef = doc(db, 'rooms', roomId.toUpperCase());
    const snap = await getDoc(roomRef);

    if (!snap.exists()) {
      throw new Error('Room not found');
    }

    const roomData = snap.data();
    if (roomData.members && roomData.members[user.uid]) {
      return roomId; // Already matched
    }

    // Add member to map
    await setDoc(roomRef, {
      members: {
        ...roomData.members,
        [user.uid]: {
          name: user.displayName || user.email?.split('@')[0],
          email: user.email,
          joinedAt: serverTimestamp(),
          isCreator: false,
        }
      }
    }, { merge: true });

    return roomId.toUpperCase();
  },

  async leaveRoom(roomId: string, mode: 'redistribute' | 'remove') {
    const user = auth.currentUser;
    if (!user) throw new Error('Not authenticated');

    // This handles logic related to members,
    // Expenses handled locally or via server-side logic in a real app,
    // but here we might just remove member from the members map.
    // Full logic will be required to handle expenses according to `mode`.
  }
};
