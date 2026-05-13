import { Router } from 'express';
import Scene from '../models/Scene';

const router = Router();

// Get all scenes
router.get('/', async (req, res) => {
  try {
    const scenes = await Scene.find().sort({ updatedAt: -1 });
    res.json(scenes);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

// Get single scene
router.get('/:id', async (req, res) => {
  try {
    const scene = await Scene.findById(req.params.id);
    if (!scene) return res.status(404).json({ message: 'Scene not found' });
    res.json(scene);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

// Create scene
router.post('/', async (req, res) => {
  const scene = new Scene(req.body);
  try {
    const newScene = await scene.save();
    res.status(201).json(newScene);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

// Update scene
router.put('/:id', async (req, res) => {
  try {
    const updatedScene = await Scene.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedScene) return res.status(404).json({ message: 'Scene not found' });
    res.json(updatedScene);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

// Delete scene
router.delete('/:id', async (req, res) => {
  try {
    const scene = await Scene.findByIdAndDelete(req.params.id);
    if (!scene) return res.status(404).json({ message: 'Scene not found' });
    res.json({ message: 'Scene deleted' });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
