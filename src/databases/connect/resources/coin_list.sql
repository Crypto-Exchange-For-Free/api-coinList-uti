CREATE TABLE `tokens`(
    `id` BIGINT NOT NULL AUTO_INCREMENT,
    `currency_id` VARCHAR(20) NOT NULL,
    `title` VARCHAR(255) NOT NULL,
    `information` TEXT,
    `official_website` VARCHAR(255) NOT NULL,
    `release_date` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `maximum_supply` FLOAT(53) NOT NULL DEFAULT '0',
    `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `position` INT NOT NULL DEFAULT '0',
    PRIMARY KEY(`id`)
);
ALTER TABLE `tokens`
ADD COLUMN `blockchain_type` varchar(255),
ADD COLUMN `blockchain_explorer_display` varchar(255),
ADD COLUMN `blockchain_explorer_url` varchar(255);
CREATE TABLE `token_social`(
    `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    `token_id` BIGINT NOT NULL,
    `url` VARCHAR(255) NOT NULL,
    `social_type` ENUM('reddit', 'discord', 'telegram', 'coingecko', 'coinmarketcap', 'coinpaprika', 'twitter', 'link')
);