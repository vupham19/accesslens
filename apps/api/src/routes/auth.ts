import { Router } from "express";

const router = Router();

router.post(
  "/register",
  async (req, res) => {
    return res.json({
      message:
        "Register endpoint"
    });
  }
);

export default router;