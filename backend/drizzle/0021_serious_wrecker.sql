PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_userSongShowcase` (
	`user` text NOT NULL,
	`song` integer NOT NULL,
	`addDate` text NOT NULL,
	PRIMARY KEY(`user`, `song`),
	FOREIGN KEY (`user`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`song`) REFERENCES `songs`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_userSongShowcase`("user", "song", "addDate") SELECT "user", "song", "addDate" FROM `userSongShowcase`;--> statement-breakpoint
DROP TABLE `userSongShowcase`;--> statement-breakpoint
ALTER TABLE `__new_userSongShowcase` RENAME TO `userSongShowcase`;--> statement-breakpoint
PRAGMA foreign_keys=ON;