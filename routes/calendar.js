const express = require('express')
const router = express.Router() // 함수의 괄호가 아니라 객체괄호(생성자 함수)

// Get users Listen
// get메서드는 파라미터가 2개 이다.
// 첫번째 파라미터 자리에는 endpoint가 온다.
// 두번째 파라미터 자리에는 콜백함수가 온다. (req, res, next) ... next 매개변수는 관습적으로 사용함. next 미사용 시 다른쪽과 연동 시 해당 매개변수가 없어서 문제 될수도..
// 콜백함수 (req:요청, res:응답, next:미들웨어)
// router.get("/")의 경우 http://localhost:3000/calendar가 앞에 이미 정의된 것과 같은 것과 같다
// router.get("/")은 실제 웹 페이지에서 http://localhost:3000/calendar과 같다
router.get("/", function(req, res, next) {
  res.send('카렌더 페이지') // res.send는  mime/type : text/plain

})

// 일정관리 1
// http://localhost:3000/calendar/calendar1
router.get("/calendar1", function(req, res, next) {
  res.render('index', {title : '일정관리1', pageName : 'pages/calendar/calendar1.ejs'}) // res.render는 mime/type : text/html -> xxx.ejs(태그와 Data 섞어쓰기 연습을 위해 이렇게 사용해봄)

})

// 일정관리2
// http://localhost:3000/calendar/calendar2
router.get("/calendar2", function(req, res, next) {
  res.render('index', {title : '일정관리2', pageName : 'pages/calendar/calendar2.ejs'}) // res.render는 mime/type : text/html -> xxx.ejs(태그와 Data 섞어쓰기 연습을 위해 이렇게 사용해봄)

})

// 일정관리3
// http://localhost:3000/calendar/calendar3
router.get("/calendar3", function(req, res, next) {
  res.render('index', {title : '일정관리3', pageName : 'pages/calendar/calendar3.ejs'}) // res.render는 mime/type : text/html -> xxx.ejs(태그와 Data 섞어쓰기 연습을 위해 이렇게 사용해봄)

})

module.exports = router;