-- Vaibhavam database schema (MySQL 8, InnoDB, utf8mb4).
-- Money is stored in paise (BIGINT). Currency code defaults to INR.
-- Vaibhavam is an event management company: customers book event services, vendors run them.
-- Phase 1 has one vendor (Vaibhavam itself). Phase 2 columns are present but unused.
-- The retail shop (cards, gifts, flowers) belongs to the sister company Kothai Pookadai, not this site.

CREATE TABLE users (
  id            BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(120) NOT NULL,
  email         VARCHAR(254) NOT NULL UNIQUE,
  phone         VARCHAR(16)  NULL, -- E.164: + and up to 15 digits
  password_hash VARCHAR(255) NOT NULL,
  role          ENUM('customer','vendor','admin') NOT NULL DEFAULT 'customer',
  is_active     TINYINT(1) NOT NULL DEFAULT 1,
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE vendors (
  id                 BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id            BIGINT UNSIGNED NOT NULL UNIQUE,
  name               VARCHAR(150) NOT NULL,
  commission_percent DECIMAL(5,2) NOT NULL DEFAULT 0,
  status             ENUM('active','pending','suspended') NOT NULL DEFAULT 'active',
  created_at         DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Event services (wedding planning, décor, ...) belong to a vendor like products do.
CREATE TABLE event_services (
  id             INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  vendor_id      BIGINT UNSIGNED NOT NULL,
  service_group  ENUM('weddings','corporate','celebrations') NOT NULL,
  name           VARCHAR(120) NOT NULL,
  slug           VARCHAR(130) NOT NULL UNIQUE,
  summary        VARCHAR(160) NOT NULL,
  description    TEXT NOT NULL,
  highlights     JSON NOT NULL, -- list of "what's included" lines
  starting_price BIGINT UNSIGNED NOT NULL,
  currency       CHAR(3) NOT NULL DEFAULT 'INR',
  is_active      TINYINT(1) NOT NULL DEFAULT 1,
  FOREIGN KEY (vendor_id) REFERENCES vendors(id),
  UNIQUE KEY uq_service_vendor (id, vendor_id) -- lets bookings check the vendor owns the service
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Booking requests from the "Book an event" page. Guests may book without an account.
CREATE TABLE event_bookings (
  id             BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  booking_number VARCHAR(20) NOT NULL UNIQUE,
  user_id        BIGINT UNSIGNED NULL,
  vendor_id      BIGINT UNSIGNED NOT NULL,
  service_id     INT UNSIGNED NOT NULL,
  event_type     VARCHAR(40) NOT NULL,
  event_date     DATE NOT NULL,
  time_slot      ENUM('morning','evening','full-day') NOT NULL,
  venue          VARCHAR(160) NOT NULL,
  city           VARCHAR(80) NOT NULL,
  guests         INT UNSIGNED NOT NULL,
  budget         BIGINT UNSIGNED NOT NULL,
  currency       CHAR(3) NOT NULL DEFAULT 'INR',
  contact_name   VARCHAR(120) NOT NULL,
  phone          VARCHAR(16) NOT NULL,
  email          VARCHAR(254) NULL, -- the short enquiry form asks only for a phone number
  notes          TEXT NULL,
  status         ENUM('new','contacted','quoted','confirmed','completed','cancelled') NOT NULL DEFAULT 'new',
  quoted_amount  BIGINT UNSIGNED NULL,
  vendor_earning BIGINT UNSIGNED NULL, -- quote minus platform_fee
  platform_fee   BIGINT UNSIGNED NULL, -- commission_percent of the quote (0 in Phase 1)
  admin_notes    TEXT NULL,
  created_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (vendor_id) REFERENCES vendors(id),
  FOREIGN KEY (service_id, vendor_id) REFERENCES event_services(id, vendor_id),
  INDEX idx_bookings_status_date (status, event_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Key/value site settings (company name, phone, email, address, accept_bookings).
CREATE TABLE store_settings (
  setting_key   VARCHAR(60) PRIMARY KEY,
  setting_value TEXT NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Past events shown on the website (portfolio).
CREATE TABLE past_events (
  id    INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  category ENUM('corporate','government','education','community') NOT NULL,
  kind  VARCHAR(40) NOT NULL,
  title VARCHAR(200) NOT NULL,
  place VARCHAR(120) NOT NULL,
  note  VARCHAR(200) NULL,
  sort_order INT NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
