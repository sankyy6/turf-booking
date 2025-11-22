-- SQL SCRIPT FOR DUMMY DATA --
-- Target Database: turf_booking
-- Instructions: Connect to your MySQL server and execute this script.

-- Use the correct database
USE turf_booking;

-- Empty existing tables to prevent conflicts if you run this script multiple times
DELETE FROM `Transactions`;
DELETE FROM `Reviews`;
DELETE FROM `Bookings`;
DELETE FROM `Turfs`;
DELETE FROM `Users`;

-- Reset auto-increment counters
ALTER TABLE `Users` AUTO_INCREMENT = 1;
ALTER TABLE `Turfs` AUTO_INCREMENT = 1;
ALTER TABLE `Bookings` AUTO_INCREMENT = 1;
ALTER TABLE `Reviews` AUTO_INCREMENT = 1;
ALTER TABLE `Transactions` AUTO_INCREMENT = 1;


-- =============================================
--  DUMMY USERS
-- =============================================
-- Note: The passwords here are hashed using bcrypt. The plain text for all is 'password123'.
-- The backend's registration logic will handle hashing automatically for new users.

INSERT INTO `Users` (`id`, `name`, `email`, `password`, `role`, `createdAt`, `updatedAt`) VALUES
(1, 'John Doe', 'john.doe@example.com', '$2a$12$R.jO9Y3.yL4A9YgY2i/Z.eW/yYgY2i/Z.eW/yYgY2i/Z.eW/yYgY2', 'user', NOW(), NOW()),
(2, 'Jane Smith', 'jane.smith@example.com', '$2a$12$R.jO9Y3.yL4A9YgY2i/Z.eW/yYgY2i/Z.eW/yYgY2i/Z.eW/yYgY2', 'user', NOW(), NOW()),
(3, 'Peter Jones', 'peter.jones@example.com', '$2a$12$R.jO9Y3.yL4A9YgY2i/Z.eW/yYgY2i/Z.eW/yYgY2i/Z.eW/yYgY2', 'owner', NOW(), NOW()),
(4, 'Admin User', 'admin@example.com', '$2a$12$R.jO9Y3.yL4A9YgY2i/Z.eW/yYgY2i/Z.eW/yYgY2i/Z.eW/yYgY2', 'admin', NOW(), NOW());


-- =============================================
--  DUMMY TURFS
-- =============================================
-- Turfs are owned by the user with role 'owner' (user_id = 3).
-- `amenities` and `images` are stored as JSON arrays.

INSERT INTO `Turfs` (`id`, `owner_id`, `name`, `location`, `description`, `price_per_hour`, `amenities`, `images`, `createdAt`, `updatedAt`) VALUES
(1, 3, 'GreenField Arena', 'Mumbai, Maharashtra', 'A lush green 5-a-side football turf with premium artificial grass. Perfect for a game after work.', 1200.00, '["Changing Room", "Parking", "Drinking Water"]', '["https://via.placeholder.com/800x400.png?text=GreenField+Arena+1", "https://via.placeholder.com/800x400.png?text=GreenField+Arena+2"]', NOW(), NOW()),
(2, 3, 'City Sports Park', 'Delhi, NCR', 'Multi-sport facility offering turfs for both cricket and football. Features floodlights for night games.', 1500.00, '["Floodlights", "Washroom", "First Aid", "Cafe"]', '["https://via.placeholder.com/800x400.png?text=City+Sports+Park+1", "https://via.placeholder.com/800x400.png?text=City+Sports+Park+2"]', NOW(), NOW()),
(3, 3, 'Skyline Sports', 'Bangalore, Karnataka', 'Rooftop turf offering a stunning view of the city. Ideal for 7-a-side football matches.', 1800.00, '["Rooftop View", "Parking", "Refreshments"]', '["https://via.placeholder.com/800x400.png?text=Skyline+Sports+1"]', NOW(), NOW());


-- =============================================
--  DUMMY BOOKINGS
-- =============================================
-- Bookings made by regular users (user_id 1 and 2) for the turfs above.

INSERT INTO `Bookings` (`id`, `user_id`, `turf_id`, `date`, `time_slot`, `amount`, `payment_status`, `booking_status`, `createdAt`, `updatedAt`) VALUES
(1, 1, 1, CURDATE() + INTERVAL 1 DAY, '18:00-19:00', 1200.00, 'paid', 'confirmed', NOW(), NOW()),
(2, 2, 2, CURDATE() + INTERVAL 2 DAY, '20:00-21:00', 1500.00, 'paid', 'confirmed', NOW(), NOW()),
(3, 1, 3, CURDATE() - INTERVAL 5 DAY, '17:00-18:00', 1800.00, 'paid', 'completed', NOW(), NOW()),
(4, 2, 1, CURDATE() - INTERVAL 10 DAY, '19:00-20:00', 1200.00, 'paid', 'completed', NOW(), NOW()),
(5, 1, 2, CURDATE() + INTERVAL 3 DAY, '10:00-11:00', 1500.00, 'pending', 'confirmed', NOW(), NOW());


-- =============================================
--  DUMMY REVIEWS
-- =============================================
-- Reviews can only be left for bookings that are 'completed'.

INSERT INTO `Reviews` (`id`, `user_id`, `turf_id`, `rating`, `comment`, `createdAt`, `updatedAt`) VALUES
(1, 1, 3, 5, 'Amazing rooftop turf! The view was incredible and the surface was top-notch. Highly recommended.', NOW(), NOW()),
(2, 2, 1, 4, 'Great turf, well-maintained. The changing rooms were clean. Would book again.', NOW(), NOW());


-- =============================================
--  DUMMY TRANSACTIONS
-- =============================================
-- Transactions linked to bookings that have a 'paid' status.

INSERT INTO `Transactions` (`id`, `booking_id`, `razorpay_payment_id`, `razorpay_order_id`, `status`, `createdAt`, `updatedAt`) VALUES
(1, 1, 'pay_xxxxxxxxxxxx01', 'order_xxxxxxxxxxx01', 'success', NOW(), NOW()),
(2, 2, 'pay_xxxxxxxxxxxx02', 'order_xxxxxxxxxxx02', 'success', NOW(), NOW()),
(3, 3, 'pay_xxxxxxxxxxxx03', 'order_xxxxxxxxxxx03', 'success', NOW(), NOW()),
(4, 4, 'pay_xxxxxxxxxxxx04', 'order_xxxxxxxxxxx04', 'success', NOW(), NOW());


SELECT 'Dummy data has been inserted successfully!' AS status;
