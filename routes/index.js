var express = require('express');
var router = express.Router();
var Item = require('../models/item');


/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'To-Do List' });
});

/* render the list and accept success variable from URL parameter */
router.get('/list', async function(req, res, next) {
  try {
    var items = await Item.find({});
    console.log(items);
    res.render('list', { title: 'To-Do List', items: items, success: req.query.success });
  } catch (error) {
    next(error);
  }
});

/* renders the new list item page */
router.get('/list/new', async function(req, res, next) {
  res.render('new', { title: 'New Item' });
});


/* takes data from new list item page and submits it to the database using the Item model */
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


/* renders the item update page and passes the itemId variable to it */
router.get('/list/update/:itemId', function(req, res) {
  res.render('update', {itemId: req.params.itemId});
});

/* takes data from the item update page and uses it to find the corresponding document and update it */
router.post('/list/update/:itemId', async function(req, res, next) {
  const document =  await Item.findOne(req.params.id);
  document.title = req.body.title;
  document.description = req.body.description;
  await document.save();
  res.redirect(303, '/list');
});

/* deletes the corresponding document from the database and sends the success variable to the item route to trigger an alert */
router.get('/list/delete/:itemId', async function(req, res, next) {
  await Item.deleteOne({_id: req.params.itemId })
  res.redirect(303, '/list?success=True');
});


module.exports = router;
