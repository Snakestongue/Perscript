import prisma from "../prisma.js";
import { getUserIdentity } from "../System/getUserIdentity.js";

export const getDebugSubmissions = async (req, res) => {
    try {
        const { isAuthenticated, databaseUserId } = getUserIdentity(req);

        if (!isAuthenticated || !databaseUserId) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const user = await prisma.user.findUnique({
            where: { clerkId: databaseUserId },
        });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const submissions = await prisma.debugSubmission.findMany({
            where: { userId: user.id },
            orderBy: { updatedAt: "desc" },
        });

        return res.json({ submissions });
    } catch (error) {
        console.error("Get debug submissions error:", error);
        return res.status(500).json({
            message: "Failed to load debug submissions",
        });
    }
};

export const saveDebugSubmission = async (req, res) => {
    try {
        const { isAuthenticated, databaseUserId } = getUserIdentity(req);

        if (!isAuthenticated || !databaseUserId) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const {
            exerciseId,
            mode,
            language,
            answer,
            selectedLine,
            code,
            correct,
        } = req.body;

        if (
            !exerciseId ||
            !["mcq", "line", "fix"].includes(mode) ||
            !["java", "python", "c++"].includes(language)
        ) {
            return res.status(400).json({
                message: "Invalid exercise information",
            });
        }

        if (
            (answer !== undefined && typeof answer !== "string") ||
            (code !== undefined && typeof code !== "string") ||
            (selectedLine !== undefined &&
                (!Number.isInteger(selectedLine) || selectedLine < 1)) ||
            (correct !== undefined && typeof correct !== "boolean")
        ) {
            return res.status(400).json({
                message: "Invalid submission data",
            });
        }

        const user = await prisma.user.findUnique({
            where: { clerkId: databaseUserId },
        });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const uniqueKey = {
            userId_exerciseId_mode_language: {
                userId: user.id,
                exerciseId,
                mode,
                language,
            },
        };

        const existing = await prisma.debugSubmission.findUnique({
            where: uniqueKey,
        });

        const isCorrect = existing?.correct || correct === true;

        const updateData = {
            ...(answer !== undefined && { answer }),
            ...(selectedLine !== undefined && { selectedLine }),
            ...(code !== undefined && { code }),
            ...(isCorrect && {
                correct: true,
                completedAt: existing?.completedAt || new Date(),
            }),
        };

        const submission = await prisma.debugSubmission.upsert({
            where: uniqueKey,
            update: updateData,
            create: {
                userId: user.id,
                exerciseId,
                mode,
                language,
                answer: answer ?? null,
                selectedLine: selectedLine ?? null,
                code: code ?? null,
                correct: correct === true,
                completedAt: correct === true ? new Date() : null,
            },
        });

        return res.json({
            message: "Debug submission saved!",
            submission,
        });
    } catch (error) {
        console.error("Save debug submission error:", error);
        return res.status(500).json({
            message: "Failed to save submission",
        });
    }
};

export const deleteDebugSubmission = async (req, res) => {
    try {
        const { isAuthenticated, databaseUserId } = getUserIdentity(req);

        if (!isAuthenticated || !databaseUserId) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const { exerciseId, mode, language } = req.params;

        if (
            !exerciseId ||
            !["mcq", "line", "fix"].includes(mode) ||
            !["java", "python", "c++"].includes(language)
        ) {
            return res.status(400).json({
                message: "Invalid exercise information",
            });
        }

        const user = await prisma.user.findUnique({
            where: { clerkId: databaseUserId },
        });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        await prisma.debugSubmission.deleteMany({
            where: {
                userId: user.id,
                exerciseId,
                mode,
                language,
            },
        });

        return res.json({ message: "Debug submission reset!" });
    } catch (error) {
        console.error("Delete debug submission error:", error);
        return res.status(500).json({
            message: "Failed to reset submission",
        });
    }
};
