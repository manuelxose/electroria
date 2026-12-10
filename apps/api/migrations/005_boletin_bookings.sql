CREATE TABLE IF NOT EXISTS boletin_bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tier TEXT NOT NULL CHECK (tier IN ('vivienda', 'potencia', 'local')),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  address TEXT NOT NULL,
  municipality TEXT NOT NULL,
  preferred_date DATE NOT NULL,
  slot TEXT NOT NULL CHECK (slot IN ('manana', 'tarde')),
  notes TEXT,
  deposit_cents INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending_payment'
    CHECK (status IN ('pending_payment', 'paid', 'expired')),
  stripe_session_id TEXT UNIQUE,
  stripe_payment_intent TEXT,
  paid_at TIMESTAMPTZ,
  ip_address TEXT,
  user_agent TEXT,
  consent_given BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_boletin_bookings_status_date
  ON boletin_bookings(status, preferred_date);
