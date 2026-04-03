import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Theme } from '../constants/theme';
import { Room } from '../hooks/useRoom';
import { formatDate } from '../utils/formatters';

const { width } = Dimensions.get('window');

interface RoomCardProps {
  room: Room;
  onPress: () => void;
}

/**
 * Premium Travel Room Card
 * Features category-specific silhouette icons and high-end typography.
 */
export function RoomCard({ room, onPress }: RoomCardProps) {
  const memberCount = Object.keys(room.members || {}).length;
  
  // Choose a silhouette icon based on trip name or common keywords
  const getIcon = () => {
    const name = room.name.toLowerCase();
    if (name.includes('beach') || name.includes('sea')) return 'sunny-outline';
    if (name.includes('mountain') || name.includes('hike')) return 'trail-sign-outline';
    if (name.includes('city') || name.includes('trip')) return 'airplane-outline';
    return 'map-outline';
  };

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={styles.container}>
      <View style={styles.card}>
        
        {/* Subtle Background Pattern (Simulated silhouette) */}
        <View style={styles.silhouetteWrap}>
          <Ionicons name={getIcon()} size={120} color="rgba(24, 87, 75, 0.03)" style={styles.silhouette} />
        </View>

        <View style={styles.content}>
          <View style={styles.header}>
            <View style={styles.titleArea}>
              <Text style={styles.title} numberOfLines={1}>{room.name}</Text>
              <Text style={styles.date}>{formatDate(room.createdAt)}</Text>
            </View>
            <View style={styles.badge}>
               <Text style={styles.badgeText}>ACTIVE</Text>
            </View>
          </View>
          
          <View style={styles.footer}>
            <View style={styles.memberBox}>
              <View style={styles.avatarStack}>
                {[1, 2, 3].slice(0, memberCount).map(i => (
                  <View key={i} style={[styles.miniAvatar, { marginLeft: i > 0 ? -8 : 0 }]}>
                    <Ionicons name="person" size={10} color={Theme.colors.primary} />
                  </View>
                ))}
              </View>
              <Text style={styles.memberText}>
                {memberCount} {memberCount === 1 ? 'member' : 'members'}
              </Text>
            </View>

            <View style={styles.balanceArea}>
              <Text style={styles.balanceLabel}>Your Balance</Text>
              <Text style={styles.balanceValue}>₹ 0.00</Text>
            </View>
          </View>

          {/* Progress Indicator */}
          <View style={styles.progressContainer}>
            <View style={[styles.progressBar, { width: '30%' }]} />
          </View>
        </View>

      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: width * 0.85,
    marginRight: 16,
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 32,
    padding: 24,
    minHeight: 160,
    position: 'relative',
    overflow: 'hidden',
    shadowColor: '#18574B',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 8,
  },
  silhouetteWrap: {
    position: 'absolute',
    right: -20,
    bottom: -20,
  },
  silhouette: {
    transform: [{ rotate: '-15deg' }],
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    zIndex: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  titleArea: {
    flex: 1,
    marginRight: 12,
  },
  title: {
    fontSize: 22,
    fontFamily: Theme.fonts.bold,
    color: Theme.colors.primary, // #18574B
    marginBottom: 4,
  },
  date: {
    fontSize: 12,
    fontFamily: Theme.fonts.medium,
    color: Theme.colors.textMuted,
  },
  badge: {
    backgroundColor: 'rgba(24, 87, 75, 0.08)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 10,
    fontFamily: Theme.fonts.bold,
    color: Theme.colors.primary,
    letterSpacing: 1,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 20,
  },
  memberBox: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarStack: {
    flexDirection: 'row',
    marginRight: 8,
  },
  miniAvatar: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  memberText: {
    fontSize: 12,
    fontFamily: Theme.fonts.bold,
    color: Theme.colors.textMuted,
  },
  balanceArea: {
    alignItems: 'flex-end',
  },
  balanceLabel: {
    fontSize: 10,
    fontFamily: Theme.fonts.medium,
    color: Theme.colors.textMuted,
    marginBottom: 2,
  },
  balanceValue: {
    fontSize: 16,
    fontFamily: Theme.fonts.bold,
    color: Theme.colors.primary,
  },
  progressContainer: {
    height: 4,
    width: '100%',
    backgroundColor: '#F3F4F6',
    borderRadius: 2,
    marginTop: 16,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: Theme.colors.primary,
    borderRadius: 2,
  }
});
