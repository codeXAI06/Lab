var express = require('express');
var router = express.Router();

const mainController = require('../controllers/main');
/* GET home page. */
router.get('/', mainController.home);
router.get('/about', mainController.about);
router.get('/add-task', mainController.addTask);
router.get('/view-tasks', mainController.viewTasks);
router.get('/edit-task', mainController.editTask);
router.get('/delete-task', mainController.deleteTask);
router.get('/categories', mainController.categories);
router.get('/error', mainController.errorPage);

module.exports = router;
