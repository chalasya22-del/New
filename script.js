// เปิด-ปิด Popup
const wrapper = document.querySelector(".wrapper");
const loginPopupBtn = document.querySelector(".btnLogin-popup");
const closeIcon = document.querySelector(".icon-close");

loginPopupBtn.addEventListener("click", () => {
  wrapper.classList.add("active-popup");
});
closeIcon.addEventListener("click", () => {
  wrapper.classList.remove("active-popup");
});

// ระบบล็อกอินอีเมล
function fakeLogin(event) {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const msg = document.getElementById("loginMsg");

  if (!email.includes("@")) {
    msg.textContent = "กรุณากรอกอีเมลให้ถูกต้อง";
    msg.style.color = "red";
    return false;
  }

  // บันทึกข้อมูลผู้ใช้
  localStorage.setItem("barbieUserEmail", email);

  // เก็บประวัติการเข้าเว็บ
  const visitTime = new Date().toLocaleString();
  let visits = JSON.parse(localStorage.getItem("barbieVisits")) || [];
  visits.push({ email, time: visitTime });
  localStorage.setItem("barbieVisits", JSON.stringify(visits));

  msg.textContent = `เข้าสู่ระบบสำเร็จ 💖 (${email})`;
  msg.style.color = "green";

  setTimeout(() => {
    wrapper.classList.remove("active-popup");
    showUserData();
  }, 1500);

  return false;
}

// แสดงข้อมูลในหน้าเว็บ
function showUserData() {
  const email = localStorage.getItem("barbieUserEmail");
  const visits = JSON.parse(localStorage.getItem("barbieVisits")) || [];
  const section = document.getElementById("userData");

  if (!email) {
    section.innerHTML = "<h3>ยังไม่มีการล็อกอิน</h3>";
    return;
  }

  section.innerHTML = `
    <h3>บัญชีผู้ใช้ปัจจุบัน</h3>
    <p><strong>${email}</strong></p>
    <h3>ประวัติการเข้าใช้งาน</h3>
    <ul>${visits.map(v => `<li>${v.email} - ${v.time}</li>`).join("")}</ul>
  `;
}

document.addEventListener("DOMContentLoaded", showUserData);
