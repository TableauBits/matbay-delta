import { relations } from "drizzle-orm/relations";
import { integer, primaryKey, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { artists } from "./artist";
import { users } from "./user";

const userArtistShowcase = sqliteTable(
    "userArtistShowcase",
    {
        user: text()
            .notNull()
            .references(() => users.id),
        artist: integer()
            .notNull()
            .references(() => artists.id),
        addDate: text()
            .notNull()
            .$defaultFn(() => new Date().toISOString()),
    },
    (t) => [primaryKey({ columns: [t.user, t.artist] })],
);

const userArtistShowcaseRelation = relations(userArtistShowcase, ({ one }) => ({
    user: one(users, { fields: [userArtistShowcase.user], references: [users.id] }),
    artist: one(artists, { fields: [userArtistShowcase.artist], references: [artists.id] }),
}));

export { userArtistShowcase, userArtistShowcaseRelation };
