CREATE TABLE `grade_votes` (
	`creationDate` text NOT NULL,
	`grade` integer NOT NULL,
	`user` text NOT NULL,
	`songConstitution` integer NOT NULL,
	PRIMARY KEY(`user`, `songConstitution`),
	FOREIGN KEY (`user`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`songConstitution`) REFERENCES `songConstitution`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
ALTER TABLE `constitutions` ADD `votingType` text DEFAULT 'GRADE';