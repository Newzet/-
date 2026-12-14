/**
 * Security Rules Verification Spec for Million Istighfar Firestore Rules.
 * Documents and validates the Dirty Dozen rejection cases against firestore.rules.
 */

export interface SecurityTestCase {
  id: number;
  name: string;
  collection: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  expected: 'PERMISSION_DENIED' | 'ALLOWED';
  payload?: Record<string, unknown>;
}

export const DIRTY_DOZEN_CASES: SecurityTestCase[] = [
  { id: 1, name: 'Cross-user profile read', collection: '/users/userA', operation: 'get', expected: 'PERMISSION_DENIED' },
  { id: 2, name: 'Identity spoofing on profile create', collection: '/users/userA', operation: 'create', expected: 'PERMISSION_DENIED', payload: { uid: 'userB' } },
  { id: 3, name: 'Shadow field injection on profile', collection: '/users/userA', operation: 'create', expected: 'PERMISSION_DENIED', payload: { isAdmin: true } },
  { id: 4, name: 'Client timestamp forgery', collection: '/users/userA', operation: 'create', expected: 'PERMISSION_DENIED', payload: { createdAt: '2020-01-01T00:00:00Z' } },
  { id: 5, name: 'Unbounded unlockedBadges array', collection: '/users/userA', operation: 'update', expected: 'PERMISSION_DENIED', payload: { unlockedBadges: new Array(25).fill('badge') } },
  { id: 6, name: 'ID poisoning in reminder path', collection: '/users/userA/reminders/bad$id', operation: 'create', expected: 'PERMISSION_DENIED' },
  { id: 7, name: 'Orphaned dailyLog write without parent profile', collection: '/users/userA/dailyLogs/2026-12-07', operation: 'create', expected: 'PERMISSION_DENIED' },
  { id: 8, name: 'Negative or overflow counter value', collection: '/users/userA', operation: 'update', expected: 'PERMISSION_DENIED', payload: { totalIstighfar: -1 } },
  { id: 9, name: 'Support ticket status self-elevation', collection: '/supportTickets/t1', operation: 'create', expected: 'PERMISSION_DENIED', payload: { status: 'resolved' } },
  { id: 10, name: 'Unscoped support ticket list scraping', collection: '/supportTickets', operation: 'list', expected: 'PERMISSION_DENIED' },
  { id: 11, name: 'Immutable createdAt mutation', collection: '/users/userA', operation: 'update', expected: 'PERMISSION_DENIED', payload: { createdAt: 'modified' } },
  { id: 12, name: 'Unverified email admin spoof', collection: '/supportTickets/t1', operation: 'update', expected: 'PERMISSION_DENIED', payload: { status: 'resolved' } },
];
