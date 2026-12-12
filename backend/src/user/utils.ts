import { count, eq } from "drizzle-orm";
import { Option, Result } from "oxide.ts";
import { v4 as uuidv4 } from "uuid";
import type { User, UserShowcase } from "../../../common/user";
import { db } from "../db/http";
import { userArtistShowcase, userSongShowcase, users } from "../db/schemas";
import type { DB } from "../db-namespace";

async function createUser(userInfo: DB.Insert.User): Promise<void> {
    userInfo.id = uuidv4();

    await db.insert(users).values(userInfo);
}

// TODO : add a generic function to just search a row from an id ? Like :
// TODO : ...(table, column, value)
async function getUser(uid: string): Promise<Result<User, Error>> {
    const operation = async () => await db.select().from(users).where(eq(users.id, uid));

    const queryResult = await Result.safe(operation());
    if (queryResult.isErr()) return queryResult;

    return Option(queryResult.unwrap().at(0)).okOr(new Error(`No user with uid: ${uid}`));
}

async function getUserFromAuth(authID: string): Promise<Result<User, Error>> {
    const operation = async () => await db.select().from(users).where(eq(users.authID, authID));

    const queryResult = await Result.safe(operation());
    if (queryResult.isErr()) return queryResult;

    return Option(queryResult.unwrap().at(0)).okOr(new Error(`No user with authID: ${authID}`));
}

async function getUidFromHandle(handle: string): Promise<Result<string, Error>> {
    const operation = async () => await db.select({ id: users.id }).from(users).where(eq(users.handle, handle));

    const queryResult = await Result.safe(operation());
    if (queryResult.isErr()) return queryResult;

    return Option(queryResult.unwrap().at(0))
        .okOr(new Error(`No user with handle: ${handle}`))
        .map((user) => user.id);
}

async function getUserShowcase(uid: string): Promise<Result<UserShowcase, Error>> {
    const operation = async () => {
        // Get song showcase for the user
        const songShowcase = await db.select().from(userSongShowcase).where(eq(userSongShowcase.user, uid));

        // Get artist showcase for the user
        const artistShowcase = await db.select().from(userArtistShowcase).where(eq(userArtistShowcase.user, uid));

        return {
            songShowcase,
            artistShowcase,
        };
    };
    return Result.safe(operation());
}

async function countUserSongShowcase(uid: string): Promise<Result<number, Error>> {
    const operation = async () => 
        await db
            .select({ count: count() })
            .from(userSongShowcase)
            .where(eq(userSongShowcase.user, uid));

    return (await Result.safe(operation()))
        .andThen((counts) => Option(counts.at(0)).okOr(new Error(`failed to count songs in showcase of user '${uid}'`)))
        .map((c) => c.count);
}

async function countUserArtistShowcase(uid: string): Promise<Result<number, Error>> {
    const operation = async () => 
        await db
            .select({ count: count() })
            .from(userArtistShowcase)
            .where(eq(userArtistShowcase.user, uid));

    return (await Result.safe(operation()))
        .andThen((counts) => Option(counts.at(0)).okOr(new Error(`failed to count artists in showcase of user '${uid}'`)))
        .map((c) => c.count);
}

export { createUser, getUidFromHandle, getUser, getUserFromAuth, getUserShowcase, countUserSongShowcase, countUserArtistShowcase };
