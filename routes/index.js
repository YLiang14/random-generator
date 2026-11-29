var express = require('express');
var router = express.Router();
var data = require('../data/data.json');

router.get('/', function(req, res, next) {
  var randomIndex = Math.floor(Math.random() * data.answers.length);
  // Pick a random whole number between 0 and (number of answers - 1).
  var randomAnswer = data.answers[randomIndex];

  res.render('index', {
    title: 'Magic 8-Ball',
    answer: randomAnswer,
    allAnswers: data.answers,
    answersCsv: data.answers.join('|||')  // join into one string
  });
});

module.exports = router;