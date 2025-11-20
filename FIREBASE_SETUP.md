# Firebase Setup Instructions

Follow these steps to configure Firebase for your Mana Kalamkari e-commerce site:

## 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Name it "Mana Kalamkari" (or your preferred name)
4. Follow the setup wizard

## 2. Enable Authentication

1. In Firebase Console, go to **Authentication** > **Sign-in method**
2. Enable **Email/Password** authentication
3. Enable **Google** authentication
   - Add your support email
   - For authorized domains, add your Lovable preview URL (e.g., `your-project.lovable.app`)

## 3. Create Firestore Database

1. Go to **Firestore Database** > **Create database**
2. Choose **Production mode**
3. Select your preferred location

## 4. Set Up Firestore Security Rules

Go to **Firestore Database** > **Rules** and paste:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Users collection
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth.uid == userId;
      allow update: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Products collection
    match /products/{productId} {
      allow read: if true; // Anyone can read products
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Orders collection
    match /orders/{orderId} {
      allow read: if request.auth.uid == resource.data.userId || 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
      allow create: if request.auth.uid == request.resource.data.userId;
      allow update: if get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Cart collection
    match /carts/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
  }
}
```

## 5. Get Your Firebase Config

1. Go to **Project Settings** (gear icon) > **General**
2. Scroll to "Your apps" section
3. Click the **</>** (Web) icon
4. Register your app (name: "Mana Kalamkari Web")
5. Copy the `firebaseConfig` object

## 6. Update Your Code

In `src/lib/firebase.ts`, replace the placeholder config with your actual Firebase config:

```typescript
const firebaseConfig = {
  apiKey: "YOUR_ACTUAL_API_KEY",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123def456"
};
```

## 7. Create First Admin User

After signing up your first user:

1. Go to **Firestore Database** > **users** collection
2. Find your user document (by email)
3. Edit the document and change `role: "user"` to `role: "admin"`

## 8. Set Up Firebase Cloud Function for Razorpay (Optional - For Payments)

Create a Cloud Function in your Firebase project:

```javascript
const functions = require('firebase-functions');
const Razorpay = require('razorpay');
const admin = require('firebase-admin');

admin.initializeApp();

const razorpay = new Razorpay({
  key_id: functions.config().razorpay.key_id,
  key_secret: functions.config().razorpay.key_secret
});

exports.createOrder = functions.https.onCall(async (data, context) => {
  // Verify user is authenticated
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
  }

  const { amount, currency = 'INR' } = data;

  try {
    const order = await razorpay.orders.create({
      amount: amount * 100, // Amount in paise
      currency: currency,
      receipt: `order_${Date.now()}`,
    });

    return { orderId: order.id };
  } catch (error) {
    throw new functions.https.HttpsError('internal', error.message);
  }
});

exports.verifyPayment = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
  }

  const { orderId, paymentId, signature } = data;
  const crypto = require('crypto');
  
  const generatedSignature = crypto
    .createHmac('sha256', functions.config().razorpay.key_secret)
    .update(orderId + '|' + paymentId)
    .digest('hex');

  if (generatedSignature === signature) {
    // Payment verified - save order to Firestore
    await admin.firestore().collection('orders').add({
      userId: context.auth.uid,
      orderId,
      paymentId,
      status: 'paid',
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    });

    return { success: true };
  } else {
    throw new functions.https.HttpsError('invalid-argument', 'Invalid signature');
  }
});
```

To deploy:
```bash
firebase functions:config:set razorpay.key_id="YOUR_KEY" razorpay.key_secret="YOUR_SECRET"
firebase deploy --only functions
```

## 9. Add Sample Products (Optional)

Go to Firestore and manually add some products to test:

Collection: `products`
Document fields:
- `name`: "Beautiful Kalamkari Dress"
- `description`: "Handcrafted traditional design"
- `price`: 1299
- `category`: "girls-dresses"
- `sizes`: ["S", "M", "L"]
- `imageUrl`: "https://images.unsplash.com/..."
- `stock`: 10
- `createdAt`: (timestamp)

## Troubleshooting

- **Authentication not working?** Check that your Lovable preview URL is in Firebase authorized domains
- **Permission denied?** Review your Firestore security rules
- **Google Sign-in not working?** Make sure Google auth is enabled in Firebase Console

Your Firebase setup is now complete! 🎉
