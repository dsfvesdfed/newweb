const express = require("express");
const Task = require("../models/Tasks");
const router = express();

// Récupérer toutes les tâches 
router.get('/', async (req, res) => { 
  try { 
    const tasks = await Task.find();
    res.json({ success: true, data: tasks }); 
  } catch (error) { 
    res.status(500).json({ success: false, message: 'Error fetching tasks' }); 
  } 
}); 
 
// Récupérer une tâche par ID 
router.get('/:id', async (req, res) => { 
  try { 
    const task = await Task.findById(req.params.id); 
    if (!task) { 
      return res.status(404).json({ success: false, message: 'Task not found' }); 
    } 
    res.json({ success: true, data: task }); 
  } catch (error) { 
    res.status(500).json({ success: false, message: 'Error fetching task' }); 
  } 
}); 
 
// Créer une nouvelle tâche 
router.post('/', async (req, res) => { 
  try { 
    const newTask = new Task(req.body); 
    await newTask.save(); 
    res.status(201).json({ success: true, data: newTask }); 
  } catch (error) { 
    res.status(500).json({ success: false, message: 'Error creating task' }); 
  } 
}); 
 
// Mettre à jour une tâche 
router.put('/:id', async (req, res) => { 
  try { 
    const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, { new: 
true}); 
    if (!updatedTask) { 
      return res.status(404).json({ success: false, message: 'Task not found' }); 
    } 
    res.json({ success: true, data: updatedTask }); 
  } catch (error) { 
    res.status(500).json({ success: false, message: 'Error updating task' }); 
  } 
}); 
 
// Supprimer une tâche 
router.delete('/:id', async (req, res) => { 
  try { 
    const deletedTask = await Task.findByIdAndDelete(req.params.id); 
    if (!deletedTask) { 
      return res.status(404).json({ success: false, message: 'Task not found' }); 
    } 
    res.json({ success: true, message: 'Task deleted' }); 
  } catch (error) { 
    res.status(500).json({ success: false, message: 'Error deleting task' }); 
  } 
}); 
 
module.exports = router; 