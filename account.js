// 5Lights Ventures – founder accounts and private profiles (Firebase Auth + Firestore).
// Exposes window.FiveL for the quiz and profile pages.
import { firebaseConfig } from './firebase-config.js';

const V = '12.11.0';
const listeners = [];
const api = {
  enabled: false, ready: false, user: null,
  onChange(fn) { listeners.push(fn); if (api.ready) fn(api.user); },
};
window.FiveL = api;
const emit = () => { api.ready = true; listeners.forEach(f => { try { f(api.user); } catch (e) { console.error(e); } }); };

if (!firebaseConfig.apiKey || firebaseConfig.apiKey.startsWith('PASTE')) {
  emit(); // not configured yet: quiz still works, saving is hidden
} else {
  try {
    const [{ initializeApp }, A, F] = await Promise.all([
      import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`),
      import(`https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`),
      import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`),
    ]);
    const app = initializeApp(firebaseConfig);
    const auth = A.getAuth(app);
    const db = F.getFirestore(app);
    api.enabled = true;

    const here = () => location.origin + location.pathname;

    api.signInGoogle = () => A.signInWithPopup(auth, new A.GoogleAuthProvider());
    api.sendLink = async (email, landing) => {
      const url = landing ? new URL(landing, location.href).href : here() + location.hash;
      await A.sendSignInLinkToEmail(auth, email, { url, handleCodeInApp: true });
      try { localStorage.setItem('5l_email', email); } catch (e) {}
    };
    api.signOut = () => A.signOut(auth);

    const resultsCol = (uid) => F.collection(db, 'users', uid, 'results');
    api.saveResult = async (r) => {
      if (!api.user) throw new Error('Not signed in');
      await F.setDoc(F.doc(db, 'users', api.user.uid, 'results', r.quizId),
        { ...r, savedAt: F.serverTimestamp() });
    };
    api.loadResults = async () => {
      if (!api.user) return [];
      const snap = await F.getDocs(resultsCol(api.user.uid));
      return snap.docs.map(d => d.data());
    };
    api.deleteAll = async () => {
      if (!api.user) return;
      const snap = await F.getDocs(resultsCol(api.user.uid));
      await Promise.all(snap.docs.map(d => F.deleteDoc(d.ref)));
    };

    // Finish an email-link sign-in if this page was opened from the email.
    if (A.isSignInWithEmailLink(auth, location.href)) {
      let email = null;
      try { email = localStorage.getItem('5l_email'); } catch (e) {}
      if (!email) email = prompt('Please confirm the email address you used to sign in:');
      if (email) {
        try {
          await A.signInWithEmailLink(auth, email, location.href);
          try { localStorage.removeItem('5l_email'); } catch (e) {}
        } catch (e) { alert('That sign-in link has expired or was already used. Please request a new one.'); }
      }
      history.replaceState(null, '', here() + location.hash);
    }

    A.onAuthStateChanged(auth, async (u) => {
      api.user = u;
      // A quiz finished before signing in is saved as soon as the founder signs in.
      if (u) {
        let p = null;
        try { p = JSON.parse(localStorage.getItem('5l_pending') || 'null'); } catch (e) {}
        if (p && p.quizId) {
          try { await api.saveResult(p); localStorage.removeItem('5l_pending'); api.justSaved = p; } catch (e) { console.error(e); }
        }
        // Results finished before signing in (one or more quizzes or Founder Profile sets).
        let q = [];
        try { q = JSON.parse(localStorage.getItem('5l_queue') || '[]'); } catch (e) {}
        if (q.length) {
          try { for (const r of q) await api.saveResult(r); localStorage.removeItem('5l_queue'); api.justSaved = q[q.length - 1]; } catch (e) { console.error(e); }
        }
      }
      emit();
    });
  } catch (e) {
    console.error('5Lights accounts unavailable', e);
    api.enabled = false; emit();
  }
}
