-- Vaibhavam database schema (MySQL 8, InnoDB, utf8mb4).
-- Money is stored in paise (BIGINT). Currency code defaults to INR.
-- Phase 1 has one vendor (the store owner). Phase 2 columns are present but unused.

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

CREATE TABLE categories (
  id   INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80) NOT NULL,
  slug VARCHAR(90) NOT NULL UNIQUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE products (
  id                BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  vendor_id         BIGINT UNSIGNED NOT NULL,
  category_id       INT UNSIGNED NOT NULL,
  name              VARCHAR(160) NOT NULL,
  slug              VARCHAR(180) NOT NULL UNIQUE,
  short_description VARCHAR(255) NOT NULL,
  description       TEXT NOT NULL,
  price             BIGINT UNSIGNED NOT NULL,
  mrp               BIGINT UNSIGNED NOT NULL,
  currency          CHAR(3) NOT NULL DEFAULT 'INR',
  stock             INT UNSIGNED NOT NULL DEFAULT 0,
  is_featured       TINYINT(1) NOT NULL DEFAULT 0,
  created_at        DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (vendor_id) REFERENCES vendors(id),
  FOREIGN KEY (category_id) REFERENCES categories(id),
  INDEX idx_products_vendor (vendor_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE product_images (
  id         BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  product_id BIGINT UNSIGNED NOT NULL,
  path       VARCHAR(255) NOT NULL, -- stored outside executable folders
  sort_order TINYINT UNSIGNED NOT NULL DEFAULT 0,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE orders (
  id           BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  order_number VARCHAR(20) NOT NULL UNIQUE,
  user_id      BIGINT UNSIGNED NOT NULL,
  currency     CHAR(3) NOT NULL DEFAULT 'INR',
  subtotal     BIGINT UNSIGNED NOT NULL,
  shipping     BIGINT UNSIGNED NOT NULL DEFAULT 0,
  total        BIGINT UNSIGNED NOT NULL,
  status       ENUM('pending','paid','packed','shipped','delivered','cancelled','refunded') NOT NULL DEFAULT 'pending',
  address_json JSON NOT NULL,
  created_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE order_items (
  id             BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  order_id       BIGINT UNSIGNED NOT NULL,
  product_id     BIGINT UNSIGNED NOT NULL,
  vendor_id      BIGINT UNSIGNED NOT NULL,
  name           VARCHAR(160) NOT NULL, -- copy at time of order
  quantity       INT UNSIGNED NOT NULL,
  price          BIGINT UNSIGNED NOT NULL, -- per unit
  vendor_earning BIGINT UNSIGNED NOT NULL,
  platform_fee   BIGINT UNSIGNED NOT NULL DEFAULT 0,
  status         ENUM('pending','paid','packed','shipped','delivered','cancelled','refunded') NOT NULL DEFAULT 'pending',
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id),
  FOREIGN KEY (vendor_id) REFERENCES vendors(id),
  INDEX idx_items_vendor (vendor_id, status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Event services (wedding planning, décor, ...) belong to a vendor like products do.
CREATE TABLE event_services (
  id             INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  vendor_id      BIGINT UNSIGNED NOT NULL,
  name           VARCHAR(120) NOT NULL,
  slug           VARCHAR(130) NOT NULL UNIQUE,
  description    VARCHAR(500) NOT NULL,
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
  email          VARCHAR(254) NOT NULL,
  notes          TEXT NULL,
  status         ENUM('new','contacted','quoted','confirmed','completed','cancelled') NOT NULL DEFAULT 'new',
  quoted_amount  BIGINT UNSIGNED NULL,
  admin_notes    TEXT NULL,
  created_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (vendor_id) REFERENCES vendors(id),
  FOREIGN KEY (service_id, vendor_id) REFERENCES event_services(id, vendor_id),
  INDEX idx_bookings_status_date (status, event_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Single-row key/value store settings (name, phone, shipping fee, accept_bookings, ...).
CREATE TABLE store_settings (
  setting_key   VARCHAR(60) PRIMARY KEY,
  setting_value TEXT NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
