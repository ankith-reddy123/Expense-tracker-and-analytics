const functions = require("firebase-functions");
const admin = require("firebase-admin");
const cors = require("cors")({ origin: true });

admin.initializeApp();
const db = admin.firestore();

/**
 * Trigger: When a new user signs up, automatically create their profile in Firestore.
 * This is an alternative/backup to doing it purely on the client side.
 */
exports.onUserCreated = functions.auth.user().onCreate(async (user) => {
  try {
    await db.collection("users").doc(user.uid).set({
      email: user.email,
      name: user.displayName || "New User",
      role: "user",
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    }, { merge: true });
    
    console.log(`Successfully created user document for: ${user.uid}`);
  } catch (error) {
    console.error("Error creating user profile:", error);
  }
});

/**
 * Trigger: Clean up user data when an account is deleted.
 */
exports.onUserDeleted = functions.auth.user().onDelete(async (user) => {
  try {
    // 1. Delete user profile
    await db.collection("users").doc(user.uid).delete();
    
    // 2. Delete all user expenses
    const expensesSnapshot = await db.collection("expenses")
      .where("userId", "==", user.uid)
      .get();
      
    const batch = db.batch();
    expensesSnapshot.docs.forEach((doc) => {
      batch.delete(doc.ref);
    });
    
    await batch.commit();
    console.log(`Successfully cleaned up data for deleted user: ${user.uid}`);
  } catch (error) {
    console.error("Error deleting user data:", error);
  }
});

/**
 * Callable Function: Admin only - Get platform statistics
 * Returns total users, total expenses logged, etc.
 */
exports.getPlatformStats = functions.https.onCall(async (data, context) => {
  // Check if caller is authenticated
  if (!context.auth) {
    throw new functions.https.HttpsError(
      "unauthenticated",
      "Only authenticated users can call this function."
    );
  }

  // Verify the caller is an admin
  const callerDoc = await db.collection("users").doc(context.auth.uid).get();
  if (!callerDoc.exists || callerDoc.data().role !== "admin") {
    throw new functions.https.HttpsError(
      "permission-denied",
      "Only administrators can access platform statistics."
    );
  }

  try {
    // This is a naive count. For production with millions of docs, 
    // use a distributed counter or the new aggregate queries.
    const usersCount = (await db.collection("users").count().get()).data().count;
    const expensesCount = (await db.collection("expenses").count().get()).data().count;

    return {
      usersCount,
      expensesCount,
      timestamp: Date.now()
    };
  } catch (error) {
    console.error("Error fetching stats:", error);
    throw new functions.https.HttpsError("internal", "Unable to gather statistics.");
  }
});
