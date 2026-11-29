var express = require('express');
var router = express.Router();
var Item = require('../models/item');


/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'To-Do List' });
});

/* render the list*/
router.get('/list', async function(req, res, next) {
  try {
    var items = await Item.find({});
    console.log(items);
    res.render('list', { title: 'To-Do List', items: items, success: req.query.success });
  } catch (error) {
    next(error);
  }
});

router.get('/list/new', async function(req, res, next) {
  res.render('new', { title: 'New Item' });
});


router.post('/list/new', async function(req, res, next) {
  try {
    var item = new Item({
      title: req.body.title,
      description: req.body.description
    });
    await item.save();
    res.redirect(303, '/list');
  } catch (error) {
    next(error);
  }
});


router.get('/list/update/:itemId', function(req, res) {
  res.render('update', {itemId: req.params.itemId});
});

router.post('/list/update/:itemId', async function(req, res, next) {
  const document =  await Item.findOne(req.params.id);
  document.title = req.body.title;
  document.description = req.body.description;
  await document.save();
  res.redirect(303, '/list');
});

router.get('/list/delete/:itemId', async function(req, res, next) {
  await Item.deleteOne({_id: req.params.itemId })
  res.redirect(303, '/list?success=True');
});


module.exports = router;
