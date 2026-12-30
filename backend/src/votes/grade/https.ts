import { type Request, type Response, Router } from "express";
import { ensureAuthMiddleware } from "../../auth/http";
import { getBody, getReqUID, HttpError, HttpStatus, sendResult } from "../../utils";
import { type GradeVoteBody } from "../../../../common/votes/grade";
import { db } from "../../db/http";
import { gradeVotes } from "../../db/schemas";
import { Result } from "oxide.ts";

// GET
async function get(req: Request, res: Response): Promise<void> {

}


// PUT
async function vote(req: Request, res: Response): Promise<void> {
    const uid = getReqUID(req);
    const body = getBody<GradeVoteBody>(req);

    // TODO : Validate grade
    // TODO : Verify that the users have access to this constitution

    const operation = async () => {
        await db.insert(gradeVotes).values({
            grade: body.grade,
            songConstitution: body.songConstitution,
            user: uid
        });
    }

    const result = (await Result.safe(operation())).mapErr(
        (err) =>
            new HttpError(
                HttpStatus.InternalError,
                `failed to add grade for participation ${body.songConstitution}': ${err}`,
            ),
    )

    sendResult(result, res);
}

const gradeApiRouter = Router();

// gradeApiRouter.get("/:constitution", ensureAuthMiddleware, get);
gradeApiRouter.put("/", ensureAuthMiddleware, vote);

export { gradeApiRouter };