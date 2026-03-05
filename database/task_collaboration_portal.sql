-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3306
-- Generation Time: Mar 05, 2026 at 08:19 PM
-- Server version: 8.0.45
-- PHP Version: 8.3.14

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `task_collaboration_portal`
--

-- --------------------------------------------------------

--
-- Table structure for table `projects`
--

DROP TABLE IF EXISTS `projects`;
CREATE TABLE IF NOT EXISTS `projects` (
  `id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(200) DEFAULT NULL,
  `description` text,
  `developer_id` int DEFAULT NULL,
  `client_id` int DEFAULT NULL,
  `status` enum('pending','in_progress','completed') DEFAULT 'pending',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `developer_id` (`developer_id`),
  KEY `client_id` (`client_id`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `projects`
--

INSERT INTO `projects` (`id`, `title`, `description`, `developer_id`, `client_id`, `status`, `created_at`) VALUES
(2, 'Website Dashboard', 'Build company dashboard', 4, 5, 'pending', '2026-03-05 15:43:47'),
(3, 'Ecommerce Website', 'Build ecommerce platform', 4, 5, 'pending', '2026-03-05 16:28:47'),
(4, 'Mobile App Backend', 'Create API for mobile app', 4, 5, 'completed', '2026-03-05 16:28:47'),
(5, 'CRM Dashboard', 'Admin dashboard system', 4, 5, 'completed', '2026-03-05 16:28:47'),
(6, 'Inventory System', 'Warehouse inventory tracker', 4, 5, 'pending', '2026-03-05 16:28:47'),
(7, 'Payment Gateway Integration', 'Integrate Stripe payment', 4, 5, 'pending', '2026-03-05 16:28:47'),
(8, 'mern stack project', 'nice project', 4, 5, 'pending', '2026-03-05 17:54:58'),
(9, 'frontend', 'UI', 6, 7, 'pending', '2026-03-05 17:58:00'),
(10, 'turf booking', 'book turf anywere', 6, 7, 'pending', '2026-03-05 18:49:08'),
(11, 'modern web', 'nice web', 6, 7, 'pending', '2026-03-05 19:52:55');

-- --------------------------------------------------------

--
-- Table structure for table `project_updates`
--

DROP TABLE IF EXISTS `project_updates`;
CREATE TABLE IF NOT EXISTS `project_updates` (
  `id` int NOT NULL AUTO_INCREMENT,
  `project_id` int DEFAULT NULL,
  `note` text,
  `attachment` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `project_id` (`project_id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `project_updates`
--

INSERT INTO `project_updates` (`id`, `project_id`, `note`, `attachment`, `created_at`) VALUES
(4, 2, ' Initial setup completed', '1772726940934-133941196092364969.jpg', '2026-03-05 16:09:00'),
(5, 2, 'nicly going', '1772734217345-133918838866596878.jpg', '2026-03-05 18:10:17'),
(6, 2, 'new note', NULL, '2026-03-05 18:15:58'),
(7, 2, 'nice we', '1772740452112-133927079549696762.jpg', '2026-03-05 19:54:12');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
CREATE TABLE IF NOT EXISTS `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `role` enum('admin','developer','client') DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `role`, `created_at`) VALUES
(3, 'Admin', 'admin@test.com', '$2b$10$w29YjjqYEoRdeuXq45.oaeM1VZ12eHwMpG9Lz88dosQZf9QqnTTC6', 'admin', '2026-03-05 13:56:47'),
(4, 'test user', 'dev@test.com', '$2b$10$EetWdGgS3uK4yTbCJZK.beQ/0S9VmuzSXVmqMDsDiBoKZZcnBDFJu', 'developer', '2026-03-05 15:39:06'),
(5, 'Client One', 'client@test.com', '$2b$10$Nl2tAUCEkVwII3kuKqBykOp6GMr11yHncSZIvn9b4p9/x944xXAsq', 'client', '2026-03-05 15:40:52'),
(6, 'nasim', 'nasim@gmail.com', '$2b$10$OMwZ1JDD/9yqbrfIcv7kG.zY64p2hokQK0B8JvdcSFmq7c9tEZZNK', 'developer', '2026-03-05 17:37:49'),
(7, 'nisam', 'nisam@gmail.com', '$2b$10$HjkPqM1JJNBqgvo//hET7OKcnp5WirPxJQaKuT1tHDsxrKhgH.aKm', 'client', '2026-03-05 17:38:09'),
(8, 'john', 'john@gmail.com', '$2b$10$hjDkm9izT/ylydsRzHEBFO9hodbAdSr3GdFk6X2F0sIXO8OwA95v2', 'developer', '2026-03-05 17:40:32');

--
-- Constraints for dumped tables
--

--
-- Constraints for table `projects`
--
ALTER TABLE `projects`
  ADD CONSTRAINT `projects_ibfk_1` FOREIGN KEY (`developer_id`) REFERENCES `users` (`id`),
  ADD CONSTRAINT `projects_ibfk_2` FOREIGN KEY (`client_id`) REFERENCES `users` (`id`);

--
-- Constraints for table `project_updates`
--
ALTER TABLE `project_updates`
  ADD CONSTRAINT `project_updates_ibfk_1` FOREIGN KEY (`project_id`) REFERENCES `projects` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
