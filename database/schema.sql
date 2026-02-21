CREATE DATABASE IF NOT EXISTS fleetflow_db;
USE fleetflow_db;

CREATE TABLE IF NOT EXISTS users (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('DISPATCHER', 'FLEET_MANAGER', 'SAFETY_OFFICER', 'FINANCE') NOT NULL,
  avatar VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS vehicles (
  id VARCHAR(36) PRIMARY KEY,
  plate_number VARCHAR(20) UNIQUE NOT NULL,
  make VARCHAR(50) NOT NULL,
  model VARCHAR(50) NOT NULL,
  year INT NOT NULL,
  status ENUM('AVAILABLE', 'ON_TRIP', 'IN_SHOP', 'RETIRED') DEFAULT 'AVAILABLE',
  capacity_kg INT NOT NULL,
  mileage INT DEFAULT 0,
  last_service_date DATE,
  next_service_due DATE,
  fuel_type ENUM('Diesel', 'Petrol', 'Electric', 'Hybrid') NOT NULL
);

CREATE TABLE IF NOT EXISTS drivers (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  license_number VARCHAR(50) UNIQUE NOT NULL,
  license_expiry DATE NOT NULL,
  status ENUM('ON_DUTY', 'ON_TRIP', 'SUSPENDED') DEFAULT 'ON_DUTY',
  total_trips INT DEFAULT 0,
  rating DECIMAL(2, 1) DEFAULT 5.0
);

CREATE TABLE IF NOT EXISTS trips (
  id VARCHAR(36) PRIMARY KEY,
  origin VARCHAR(255) NOT NULL,
  destination VARCHAR(255) NOT NULL,
  vehicle_id VARCHAR(36),
  driver_id VARCHAR(36),
  status ENUM('DRAFT', 'DISPATCHED', 'COMPLETED', 'CANCELLED') DEFAULT 'DRAFT',
  cargo_description TEXT,
  cargo_weight_kg INT,
  scheduled_date DATETIME NOT NULL,
  completed_date DATETIME,
  distance INT,
  estimated_cost DECIMAL(10, 2),
  FOREIGN KEY (vehicle_id) REFERENCES vehicles(id),
  FOREIGN KEY (driver_id) REFERENCES drivers(id)
);

CREATE TABLE IF NOT EXISTS maintenance_records (
  id VARCHAR(36) PRIMARY KEY,
  vehicle_id VARCHAR(36) NOT NULL,
  type ENUM('Preventive', 'Corrective', 'Emergency') NOT NULL,
  description TEXT NOT NULL,
  date DATE NOT NULL,
  cost DECIMAL(10, 2) NOT NULL,
  status ENUM('Scheduled', 'In Progress', 'Completed') DEFAULT 'Scheduled',
  FOREIGN KEY (vehicle_id) REFERENCES vehicles(id)
);

CREATE TABLE IF NOT EXISTS fuel_records (
  id VARCHAR(36) PRIMARY KEY,
  vehicle_id VARCHAR(36) NOT NULL,
  driver_id VARCHAR(36) NOT NULL,
  date DATE NOT NULL,
  liters DECIMAL(10, 2) NOT NULL,
  cost_per_liter DECIMAL(10, 2) NOT NULL,
  total_cost DECIMAL(10, 2) NOT NULL,
  odometer INT NOT NULL,
  station VARCHAR(255) NOT NULL,
  FOREIGN KEY (vehicle_id) REFERENCES vehicles(id),
  FOREIGN KEY (driver_id) REFERENCES drivers(id)
);
