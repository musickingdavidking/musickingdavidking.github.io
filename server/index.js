require('dotenv').config();
const express = require('express');
const Stripe = require('stripe');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const port = process.env.PORT || 4242;

if (!process.env.STRIPE_SECRET_KEY) {
  console.warn('Warning: STRIPE_SECRET_KEY not set. create-checkout-session will fail until configured.');
}

const stripe = Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_replace_me');

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, '..'))); // serve the frontend files

// Minimal endpoint to create a Stripe Checkout Session
app.post('/create-checkout-session', async (req, res) => {
  try {
    const { priceId, successUrl, cancelUrl } = req.body;
    if (!priceId) return res.status(400).json({ error: 'Missing priceId' });

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: successUrl || `${req.protocol}://${req.get('host')}/?success=1`,
      cancel_url: cancelUrl || `${req.protocol}://${req.get('host')}/?canceled=1`,
    });

    res.json({ id: session.id });
  } catch (err) {
    console.error('Stripe session error', err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
