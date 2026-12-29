import { relations } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { SONGS_PER_USER_DEFAULT } from "../../../../common/constitution";
import { songConstitution } from "./songConstitution";
import { users } from "./user";
import { userConstitution } from "./userConstitution";

const constitutions = sqliteTable("constitutions", {
    id: integer("id").primaryKey(),
    creationDate: text()
        .notNull()
        .$defaultFn(() => new Date().toISOString()),

    name: text().notNull(),
    description: text().notNull(),
    owner: text()
        .notNull()
        .references(() => users.id),
    nSongs: integer().default(SONGS_PER_USER_DEFAULT).notNull(),
    votingType: text({ enum: ["GRADE"] }).default("GRADE"),
});

const constitutionsRelations = relations(constitutions, ({ many }) => ({
    songConstitution: many(songConstitution), // A constitution have multiple songs
    userConstitution: many(userConstitution), // A constitution have multiple users
}));

export { constitutions, constitutionsRelations };
