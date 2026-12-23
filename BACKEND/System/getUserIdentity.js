import { getAuth } from "@clerk/express";
export const getUserIdentity = (req) => {
    const auth = getAuth(req);

    console.log("CLERK ID:", auth.userId);
    console.log("SESSION CLAIMS:", auth.sessionClaims);

    return {
        isAuthenticated: auth.isAuthenticated,
        clerkUserId: auth.userId,
        databaseUserId: auth.sessionClaims?.userId || auth.userId,
    };
};