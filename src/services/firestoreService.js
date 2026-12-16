import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../config/firebase';

const sortByOrder = (items) =>
  [...items].sort((a, b) => (a.order ?? 999) - (b.order ?? 999));

const filterPublished = (items) =>
  items.filter((item) => item.published !== false);

/**
 * Fetches live site content (gallery, projects, services, team, company, settings)
 * directly from Cloud Firestore — zero Express server required.
 * Returns null for any collection that is empty or unreadable so callers can
 * cleanly keep their Cloudinary-backed defaults.
 */
export async function fetchSiteContentFromFirestore() {
  if (!isFirebaseConfigured || !db) return null;

  const safeCollection = async (name) => {
    try {
      const snap = await getDocs(collection(db, name));
      if (snap.empty) return null;
      return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    } catch {
      return null;
    }
  };

  const safeDoc = async (colName, docId) => {
    try {
      const snap = await getDoc(doc(db, colName, docId));
      return snap.exists() ? snap.data() : null;
    } catch {
      return null;
    }
  };

  const [galleryRaw, projectsRaw, servicesRaw, teamRaw, companyDoc, settingsDoc] =
    await Promise.all([
      safeCollection('gallery'),
      safeCollection('projects'),
      safeCollection('services'),
      safeCollection('team'),
      safeDoc('company', 'main'),
      safeDoc('settings', 'main'),
    ]);

  return {
    gallery: galleryRaw ? sortByOrder(filterPublished(galleryRaw)) : null,
    projects: projectsRaw ? sortByOrder(filterPublished(projectsRaw)) : null,
    services: servicesRaw ? sortByOrder(filterPublished(servicesRaw)) : null,
    team: teamRaw ? sortByOrder(filterPublished(teamRaw)) : null,
    company: companyDoc,
    settings: settingsDoc,
  };
}

/**
 * Saves a gallery photo record (Cloudinary URL + metadata) directly to Firestore.
 */
export async function saveGalleryPhotoToFirestore({
  imageUrl,
  publicId,
  title,
  caption,
  category = 'petrol-pumps',
  location = 'Karachi, Pakistan',
  order = 999,
}) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Firebase Firestore is not configured.');
  }
  const ref = await addDoc(collection(db, 'gallery'), {
    imageUrl,
    publicId,
    title: typeof title === 'string' ? { en: title, ur: title } : title,
    caption: typeof caption === 'string' ? { en: caption, ur: caption } : caption,
    category,
    location,
    published: true,
    order,
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

/**
 * Submits a customer inquiry directly into Firestore `inquiries` collection.
 */
export async function submitInquiryToFirestore(payload) {
  if (!isFirebaseConfigured || !db) return null;
  try {
    const ref = await addDoc(collection(db, 'inquiries'), {
      ...payload,
      status: 'new',
      source: 'website',
      createdAt: serverTimestamp(),
    });
    return ref.id;
  } catch {
    return null;
  }
}
