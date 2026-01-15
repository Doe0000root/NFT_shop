import { Component } from "react";
import { useState } from "react";
import { ComponentLifecycle } from "react";
function Timer(){
    const countDownDate = new Date("Aug 28, 2024 16:00:00").getTime();
    const start = setInterval(function() {
    const now = new Date().getTime();

    const distance = countDownDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("time").innerHTML = days + "d " + hours + "h "
    + minutes + "m " + seconds + "s ";


    if (distance < 0) {
        clearInterval(start);
        document.getElementById("time").innerHTML = "EXPIRED";
    }
    }, 1000);
    const countDownDate1 = new Date("Aug 30, 2023 16:00:00").getTime();

  const start_1 = setInterval(function() {

    const now = new Date().getTime();

    const distance = countDownDate1 - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("time1").innerHTML = days + "d " + hours + "h "
    + minutes + "m " + seconds + "s ";


    if (distance < 0) {
      clearInterval(start);
      document.getElementById("time1").innerHTML = "EXPIRED";
    }
  }, 1000);


  const countDownDate2 = new Date("Aug 30, 2023 16:00:00").getTime();

  const start_2 = setInterval(function() {

    const now = new Date().getTime();

    const distance = countDownDate2 - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("time2").innerHTML = days + "d " + hours + "h "
    + minutes + "m " + seconds + "s ";


    if (distance < 0) {
      clearInterval(start);
      document.getElementById("time2").innerHTML = "EXPIRED";
    }
  }, 1000);


  const countDownDate3 = new Date("Aug 30, 2023 16:00:00").getTime();

  const start_3 = setInterval(function() {

    const now = new Date().getTime();

    const distance = countDownDate3 - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("time3").innerHTML = days + "d " + hours + "h "
    + minutes + "m " + seconds + "s ";


    if (distance < 0) {
      clearInterval(start);
      document.getElementById("time3").innerHTML = "EXPIRED";
    }
  }, 1000);
  }
export default Timer;