// Firestore data access layer for InspoSphere
// This module initializes Firebase (if configured) and exposes helper functions.

(function(global) {
  const state = {
    enabled: false,
    app: null,
    db: null,
    initialized: false
  };

  function safeLog(...args) {
    // Lightweight logger to avoid console noise
    if (state.enabled) console.log('[Firestore]', ...args);
  }

  function init() {
    if (state.initialized) return state.enabled;
    state.initialized = true;

    try {
      // Feature detect Firebase v9+ SDK on window
      const hasFirebase = !!(global.firebase || (global.firebaseApp && global.firebaseApp.initializeApp) || global.firebase?.initializeApp);
      const hasConfig = !!global.FIREBASE_CONFIG && !!global.FIREBASE_CONFIG.projectId;

      if (!hasFirebase || !hasConfig) {
        // Not configured; keep disabled
        return false;
      }

      // Using Firebase v9 compat if available in global namespace
      const fb = global.firebase;
      if (!fb || !fb.initializeApp) {
        return false;
      }

      state.app = fb.apps?.length ? fb.app() : fb.initializeApp(global.FIREBASE_CONFIG);
      state.db = fb.firestore();
      state.enabled = true;
      safeLog('Initialized with project:', global.FIREBASE_CONFIG.projectId);
      return true;
    } catch (err) {
      console.warn('Firestore init failed:', err);
      state.enabled = false;
      return false;
    }
  }

  function isEnabled() {
    return state.enabled || init();
  }

  // Collections: users, boards, pins
  // Subcollections (per pin): likes, comments

  async function getUser(uid) {
    if (!isEnabled()) return null;
    const ref = state.db.collection('users').doc(uid);
    const snap = await ref.get();
    return snap.exists ? { id: snap.id, ...snap.data() } : null;
  }

  async function upsertUser(uid, data) {
    if (!isEnabled()) return { success: false, reason: 'firestore-disabled' };
    await state.db.collection('users').doc(uid).set({
      ...data,
      updatedAt: Date.now()
    }, { merge: true });
    return { success: true };
  }

  async function getBoardsByUser(uid) {
    if (!isEnabled()) return [];
    const qs = await state.db.collection('boards').where('ownerId', '==', uid).orderBy('updatedAt', 'desc').get();
    return qs.docs.map(d => ({ id: d.id, ...d.data() }));
  }

  async function createBoard(data) {
    if (!isEnabled()) return { success: false, reason: 'firestore-disabled' };
    const payload = {
      title: data.title,
      description: data.description || '',
      coverImage: data.coverImage || '',
      isPrivate: !!data.isPrivate,
      ownerId: data.ownerId,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      pinsCount: 0,
      views: 0
    };
    const ref = await state.db.collection('boards').add(payload);
    return { success: true, id: ref.id };
  }

  async function getPinsByBoard(boardId) {
    if (!isEnabled()) return [];
    const qs = await state.db.collection('pins').where('boardId', '==', boardId).orderBy('createdAt', 'desc').get();
    return qs.docs.map(d => ({ id: d.id, ...d.data() }));
  }

  async function createPin(data) {
    if (!isEnabled()) return { success: false, reason: 'firestore-disabled' };
    const payload = {
      boardId: data.boardId,
      title: data.title,
      description: data.description || '',
      imageUrl: data.imageUrl,
      tags: data.tags || [],
      sourceUrl: data.sourceUrl || '',
      createdAt: Date.now(),
      likesCount: 0,
      commentsCount: 0,
      isPrivate: !!data.isPrivate
    };
    const ref = await state.db.collection('pins').add(payload);
    // Increment board pin count
    await state.db.collection('boards').doc(data.boardId).set({ pinsCount: firebase.firestore.FieldValue.increment(1), updatedAt: Date.now() }, { merge: true });
    return { success: true, id: ref.id };
  }

  // Likes
  async function toggleLike(pinId, uid) {
    if (!isEnabled()) return { success: false, reason: 'firestore-disabled' };
    const likeRef = state.db.collection('pins').doc(pinId).collection('likes').doc(uid);
    const snap = await likeRef.get();
    if (snap.exists) {
      await likeRef.delete();
      await state.db.collection('pins').doc(pinId).set({ likesCount: firebase.firestore.FieldValue.increment(-1) }, { merge: true });
      return { success: true, liked: false };
    } else {
      await likeRef.set({ uid, createdAt: Date.now() });
      await state.db.collection('pins').doc(pinId).set({ likesCount: firebase.firestore.FieldValue.increment(1) }, { merge: true });
      return { success: true, liked: true };
    }
  }

  async function addComment(pinId, { uid, text }) {
    if (!isEnabled()) return { success: false, reason: 'firestore-disabled' };
    const comments = state.db.collection('pins').doc(pinId).collection('comments');
    await comments.add({ uid, text, createdAt: Date.now() });
    await state.db.collection('pins').doc(pinId).set({ commentsCount: firebase.firestore.FieldValue.increment(1) }, { merge: true });
    return { success: true };
  }

  // Expose API
  global.InspoFirestore = {
    init,
    isEnabled,
    getUser,
    upsertUser,
    getBoardsByUser,
    createBoard,
    getPinsByBoard,
    createPin,
    toggleLike,
    addComment
  };
})(window);
