// const timeOutReturn = setTimeout(() => { "5초 경과" }, 5000)

// const intervalReturn = setInterval(() => {"time out"}, 1000)
// // console.log(timeOutReturn)
// console.log(intervalReturn)

// setTimeout(() => {
//     console.log("5초 경과")
// }, 5000)

const timerId = setInterval(() => {
    console.log("1초마다 출력")
}, 1000)

setTimeout(() => {
    clearInterval(timerId)
    console.log("타이머 종료")
}, 5000)