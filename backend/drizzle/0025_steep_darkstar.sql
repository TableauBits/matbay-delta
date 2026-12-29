ALTER TABLE `grade_votes` RENAME TO `gradeVotes`;--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_gradeVotes` (
	`creationDate` text NOT NULL,
	`grade` integer NOT NULL,
	`user` text NOT NULL,
	`songConstitution` integer NOT NULL,
	PRIMARY KEY(`user`, `songConstitution`),
	FOREIGN KEY (`user`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`songConstitution`) REFERENCES `songConstitution`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_gradeVotes`("creationDate", "grade", "user", "songConstitution") SELECT "creationDate", "grade", "user", "songConstitution" FROM `gradeVotes`;--> statement-breakpoint
DROP TABLE `gradeVotes`;--> statement-breakpoint
ALTER TABLE `__new_gradeVotes` RENAME TO `gradeVotes`;--> statement-breakpoint
PRAGMA foreign_keys=ON;