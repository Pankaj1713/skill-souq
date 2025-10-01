# Stripe Payment Integration Guide

## 🎯 Overview
This guide explains how to set up and use Stripe payments in your SkillSouq application.

## 📋 Prerequisites
- A Stripe account (sign up at https://stripe.com)
- Node.js and npm installed
- Next.js application running

## 🔧 Setup Instructions

### Step 1: Get Your Stripe API Keys

1. Go to [Stripe Dashboard](https://dashboard.stripe.com/test/apikeys)
2. Copy your **Publishable key** (starts with `pk_test_`)
3. Copy your **Secret key** (starts with `sk_test_`)

### Step 2: Configure Environment Variables

Create a `.env.local` file in your project root with:

```env
# Stripe Configuration
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key_here
STRIPE_SECRET_KEY=sk_test_your_secret_key_here
```

**Important:** 
- Never commit your `.env.local` file to Git
- Use test keys for development
- Switch to live keys only in production

### Step 3: Restart Your Development Server

```bash
npm run dev
```

## 🚀 How It Works

### Payment Flow

1. **User clicks "Proceed to Checkout"**
   - If payable amount is 0 (paid fully with coins), checkout completes immediately
   - Otherwise, Stripe payment is initiated

2. **Stripe Payment Intent Creation**
   - API creates a payment intent with the amount
   - Returns payment details including:
     - `customer`: Customer ID
     - `ephemeralKey`: Temporary key for mobile apps
     - `paymentIntent`: Client secret for payment
     - `id`: Payment intent ID

3. **Payment Processing**
   - Payment details are logged to console
   - Details are stored in localStorage
   - Checkout is completed

4. **Success Redirect**
   - User is redirected to `/my-courses` page

### Code Structure

#### API Endpoint
`/app/api/stripe-payment/route.ts`
- Creates Stripe customers
- Generates ephemeral keys
- Creates payment intents

#### API Service
`/api/user/ApiService.ts`
- `createStripePayment()` - Calls the Stripe API endpoint

#### Cart Component
`/components/cart/Cart.tsx`
- `handleCheckout()` - Main checkout handler
- Integrates Stripe payment flow

## 🔑 API Response Example

When you create a payment, you'll receive:

```json
{
  "customer": "cus_T9IapyJgIHxUey",
  "ephemeralKey": "ek_test_YWNjdF8xUml...",
  "id": "pi_3SCzzPFm54m0ya9KADw",
  "paymentIntent": "pi_3SC0ya9KADw_secret_eD4ClNB0N4P1nYIjGnI2XbZwO",
  "publishableKey": "pk_test_..."
}
```

## 📱 Testing

### Test Card Numbers

Use these test cards from Stripe:

| Card Number | Description |
|------------|-------------|
| `4242 4242 4242 4242` | Successful payment |
| `4000 0000 0000 0002` | Card declined |
| `4000 0000 0000 9995` | Insufficient funds |

- Use any future expiry date (e.g., 12/34)
- Use any 3-digit CVC
- Use any postal code

## 🎨 Advanced Integration (Optional)

### Option 1: Stripe Checkout Session

For a fully hosted payment page, modify the checkout handler:

```typescript
const session = await createCheckoutSession({
  amount: payable,
  successUrl: `${window.location.origin}/my-courses`,
  cancelUrl: `${window.location.origin}/cart`,
});

// Redirect to Stripe Checkout
window.location.href = session.url;
```

### Option 2: Stripe Elements

For embedded payment forms, use Stripe Elements:

1. Install additional package:
```bash
npm install @stripe/react-stripe-js --legacy-peer-deps
```

2. Create a payment form component with Stripe Elements
3. See example in `/components/cart/StripePaymentForm.tsx` (if created)

## 🔐 Security Best Practices

1. **Never expose your secret key** in client-side code
2. **Validate amounts** on the server side
3. **Use webhooks** to confirm payments server-side
4. **Enable 3D Secure** for additional security
5. **Log all transactions** for audit purposes

## 🐛 Troubleshooting

### Common Issues

**Error: "Stripe publishable key not found"**
- Solution: Make sure `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` is set in `.env.local`
- Restart your dev server after adding env variables

**Error: "Invalid API key"**
- Solution: Verify your keys are correct and match test/live mode

**Payment not completing**
- Solution: Check browser console for errors
- Verify the amount is greater than 0
- Check Stripe Dashboard logs

## 📚 Resources

- [Stripe Documentation](https://stripe.com/docs)
- [Stripe Testing](https://stripe.com/docs/testing)
- [Stripe Dashboard](https://dashboard.stripe.com)
- [Stripe API Reference](https://stripe.com/docs/api)

## 🆘 Support

For Stripe-specific issues, contact:
- Stripe Support: https://support.stripe.com
- Stripe Community: https://github.com/stripe

For application issues, refer to your development team.
