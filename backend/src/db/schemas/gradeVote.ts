import { integer, primaryKey, sqliteTable, text } from "drizzle-orm/sqlite-core"
import { users } from "./user";
import { songConstitution } from "./songConstitution";
import { relations } from "drizzle-orm";
 
const gradeVotes = sqliteTable("gradeVotes", {
    creationDate: text()
            .notNull()
            .$defaultFn(() => new Date().toISOString()),

    grade: integer().notNull(),
    user: text()
        .notNull()
        .references(() => users.id),
    songConstitution: integer()
        .notNull()
        .references(() => songConstitution.id)   
},
    (t) => [primaryKey({ columns: [t.user, t.songConstitution]})]
);

const gradeVotesRelation = relations(gradeVotes, ({ one }) => ({
    songConstitution: one(songConstitution, { fields: [gradeVotes.songConstitution], references: [songConstitution.id] }),
}));

export { gradeVotes, gradeVotesRelation }