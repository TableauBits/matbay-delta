PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_userArtistShowcase` (
	`user` text NOT NULL,
	`artist` integer NOT NULL,
	`addDate` text NOT NULL,
	PRIMARY KEY(`user`, `artist`),
	FOREIGN KEY (`user`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`artist`) REFERENCES `artists`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_userArtistShowcase`("user", "artist", "addDate") SELECT "user", "artist", "addDate" FROM `userArtistShowcase`;--> statement-breakpoint
DROP TABLE `userArtistShowcase`;--> statement-breakpoint
ALTER TABLE `__new_userArtistShowcase` RENAME TO `userArtistShowcase`;--> statement-breakpoint
PRAGMA foreign_keys=ON;