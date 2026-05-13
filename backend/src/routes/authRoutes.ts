import { Router } from 'express';
import User from '../models/User';

const router = Router();

// Login
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await User.findOne({ username, password });
    if (!user) {
      return res.status(401).json({ message: '用户名或密码错误' });
    }
    res.json({
      id: user._id,
      username: user.username,
      role: user.role
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
