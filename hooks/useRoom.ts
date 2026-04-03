import { useState, useEffect } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../services/firebase';
import { Member } from '../utils/settlement';

export interface Room {
  id: string;
  name: string;
  createdBy: string;
  createdAt: any;
  allowMemberDelete: boolean;
  members: Record<string, Member>;
}

export function useRoom(roomId: string | undefined) {
  const [room, setRoom] = useState<Room | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!roomId) {
      setRoom(null);
      setLoading(false);
      return;
    }

    const unsubscribe = onSnapshot(
      doc(db, 'rooms', roomId),
      (docSnap) => {
        if (docSnap.exists()) {
          setRoom({ id: docSnap.id, ...docSnap.data() } as Room);
        } else {
          setRoom(null);
          setError(new Error('Room not found'));
        }
        setLoading(false);
      },
      (err) => {
        setError(err);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [roomId]);

  return { room, loading, error };
}
